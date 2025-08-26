import { LightningElement, api, wire } from 'lwc';
import getExpenseList from '@salesforce/apex/ExpenseController.getExpense';
import { CurrentPageReference } from 'lightning/navigation';
import { fireEvent } from 'c/pubsub';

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
  data;
  columns = columns;

  @wire(CurrentPageReference) pageRef;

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
    })
  }

  handleRowActions(event){
    let actionName = event.detail.action.name;
    console.log(actionName);
    let currentRow = event.detail.row;
    switch(actionName) {
      case "delete" : this.deleteExpenseRecord(currentRow);
      break;
    }

  }

  deleteExpenseRecord(row) {
    const payloadDetails = {detail: { record: row }}
    fireEvent(this.pageRef, 'pubsubdeleteclickinlwc', payloadDetails);
    // let deleteEvent = new CustomEvent('deleteclick', payloadDetails);
    // this.dispatchEvent(deleteEvent);

  }

}