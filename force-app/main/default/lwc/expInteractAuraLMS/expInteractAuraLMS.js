import { LightningElement, api, wire, track } from 'lwc';
import getExpenseList from '@salesforce/apex/ExpenseController.getExpense';
import { CurrentPageReference } from 'lightning/navigation';
import { fireEvent } from 'c/pubsub';
import ExpMsgChannel from '@salesforce/messageChannel/expensemsgChannel__c';
import { MessageContext, publish, subscribe, unsubscribe, APPLICATION_SCOPE } from 'lightning/messageService';

const actions = [
  {label: "Record Details", name: "record_details"},
  {label: "Edit", name: "edit"},
  {label: "Delete", name: "delete"}
];

const columns = [
  {label: 'Name', fieldName: 'Name', type: "text"},
  {label: 'Amount', fieldName: 'Amount__c', type: "currency", typeAttributes: { currencyCode: 'USD',  maximumFractionDigits: '2'}},
  {label: 'Date', fieldName: 'Date__c', type: "date"},
  {label: 'Description', fieldName: 'Description__c', type: 'text'},
  {type: "action", typeAttributes:{ rowActions: actions }}
];

export default class ExpenseListLwc extends LightningElement {
  @api expenselist;
  @api listofrecords;
  data = [];
  columns = columns;

  subscription = null

  @wire(CurrentPageReference) pageRef;
  @wire(MessageContext) msgContext;

  connectedCallback() {
    console.log('inside connected callback');
    let datalist = [];
    getExpenseList().then(result=>{
      for(let i = 0; i < result.length; i++){
        datalist.push({
          Id: result[i].Id,
          Name: result[i].Name,
          Amount__c: result[i].Amount__c,
          Date__c: result[i].Date__c,
          Description__c: result[i].Description__c
        })
      }
      this.data = datalist;
      console.log(this.data);
    }).catch(error=>{
      console.log(error.message);
    });

    if(!this.subscription) {
        this.subscription = subscribe(this.msgContext, ExpMsgChannel, det=>{
           // let initData = this.data;
           // console.log('initData');
           // console.log(this.data);
            this.detialHandler(det);
        },
        {scope: APPLICATION_SCOPE}
        )
    }

  }

  disconnectedCallback() {
    unsubscribe(this.subcription);
    this.subscription = null;
  }

  handleRowActions(event){
    let actionName = event.detail.action.name;
    console.log(actionName);
    let currentRow = event.detail.row;
    switch(actionName) {
      case "delete" : 
      //this.deleteExpenseRecord(currentRow);
      this.deleteExpRecordLMS(currentRow);
      break;
    }

  }

  deleteExpenseRecord(row) {
    const payloadDetails = {detail: { record: row }}
    fireEvent(this.pageRef, 'pubsubdeleteclickinlwc', payloadDetails);
    // let deleteEvent = new CustomEvent('deleteclick', payloadDetails);
    // this.dispatchEvent(deleteEvent);

  }

  deleteExpRecordLMS(row) {
    const payload  = {
      rowDetails: row,
      from: 'ExpListLWC'
    }

    publish(this.msgContext, ExpMsgChannel, payload);
  }

  detialHandler(payload) {
  //let dataList = this.data;
	let dataList = JSON.parse(JSON.stringify(this.data));
    const recordId = payload.rowDetails.Id;
	console.log('Before');
    console.log(JSON.stringify(this.data));
    //this.data = dataList.filter(el => el.Id !== recordId);
    for(let i=0; i < dataList.length; i++) {
        if(dataList[i].Id === recordId) {
          dataList.splice(dataList.indexOf(dataList[i]), 1);
         // this.data = dataList;
           break;
        }
    }
    this.data = dataList;
	//this.data = [];
  // The problem arise from the concept of call by value and call by reference
  // when we assign this.data to datalist and then again assign datalist to this.data it actually refers this.data again 
  // so the html cannot understand the change or new assignment in this.data and resulted in not updating the UI with new values.
  // the below solution also works. And the above solution is for deep cloning which actually call by values.
  // let newData = [];
  // for(let i =0; i < dataList.length; i++) {
  //     newData.push(dataList[i]);
  // }

	// this.data = newData;

  //this.updateRecordView();
	console.log('After');
    console.log(JSON.stringify(this.data));
  }

  updateRecordView() {
    setTimeout(() => {
         eval("$A.get('e.force:refreshView').fire();");
    }, 1000); 
 }

}