({
    doInit : function(component, event, helper) {
        const actions = [
            {label: "Record Details", name: "record_details"},
            {label: "Edit", name: "edit"},
            {label: "Delete", name: "delete"}
        ];

        const columns =  [{label: 'Name', fieldName: 'Name', type: "text"},
        {label: 'Amount', fieldName: 'Amount__c', type: "currency", typeAttributes: { currencyCode: 'USD',  maximumFractionDigits: '2'}},
        {label: 'Date', fieldName: 'Date__c', type: "date"},
        {label: 'Description', fieldName: 'Description__c', type: 'text'},
        {type: "action", typeAttributes:{ rowActions: actions }}]

       // console.log('==== Inside Child Component ====');
        // let cmpColumns = component.get('v.columns');
        let action = component.get('c.getExpense');
        action.setCallback(this, ((response) =>{
            let getComp = component.get('v.expenseslist');
           // console.log(getComp);
            let status = response.getState();
           // console.log('expensesList '+status);
            let expenseList = response.getReturnValue();
            //console.log(expenseList);
            component.set('v.columns', columns)
            if(status === 'SUCCESS') {
                //expenseList.push({'Name': '001', 'Amount__c': 1, 'Date__c': '2022-01-07', 'Description__c': 'test'});
                component.set('v.expenseslist', expenseList);
                let newExpList = component.get('v.expenseslist');
               // console.log('newExpList'+newExpList);
            }
        }));
        $A.enqueueAction(action);
     },
     handleRowAction: function(component, event, helper) {
        const action = event.getParam('action');
        const row = event.getParam('row');
        console.log(row);
        console.log(action.name);
        console.log(row.Id);
        switch(action.name) {
            case 'delete': 

            let expenses = component.get('v.expenseslist');
            for(let i = 0; i < expenses.length; i++){
                console.log(expenses[i].Id);
                if(expenses[i].Id === row.Id) {
                    expenses.splice(i, 1);
                    break;
                }
            }
            component.set('v.expenseslist', expenses);

            const payload = {
                rowDetails: row,
                from: "ExpListAura"
            }
            const messageChannel = component.find('messageChannel');
            messageChannel.publish(payload);
            break;
        }
     },

     recordHandler: function(component, event, helper) {
        if(event && event.getParam("rowDetails") && event.getParam("from") === "ExpListLWC") {
            const record = event.getParam("rowDetails");
            let expList = component.get("v.expenseslist");
            for(let i = 0; i < expList.length; i++) {
                if(expList[i].Id === record.Id) {
                    expList.splice(expList.indexOf(expList[i]), 1);
                    break;
                 }
            }
            component.set("v.expenseslist", expList);
        }
    }

     
    // subscribeEvent: function(component, event, helper) {
    //     const pubsubModule = component.find('"pubSubModule');

    //     const callbackFunction = $A.getCallback(function(payload){
    //         //component.set("v.expenseslist", payload);
    //     });
    //     pubsubModule.registerListener('pubsubdeleteclick', callbackFunction);
    // }
})