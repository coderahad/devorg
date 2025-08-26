({  handleCreateExpense: function(component, event, helper) {
        let expense = event.getParam("expense");
        helper.createExpense(component, expense);
       // console.log('DDD'+ expense.Name);
    }
    ,
    doInit : function(component, event, helper) {
       // console.log('==== inside Parent Component ====');
        let action = component.get("c.getExpense");
        action.setCallback(this, ((response)=>{
            let getComp = component.get('v.expenses');
           // console.log(getComp);
            let stat = response.getState();
            if(stat === 'SUCCESS') {
                let expenseList = response.getReturnValue();
                console.log(expenseList);
                component.set("v.expenses", expenseList);
                console.log(component.get('v.expenses'));
            }
        }));
        $A.enqueueAction(action);
    },
    subscribeEvent: function(component, event, helper) {
         const pubsubModule = component.find('pubsubModule');
          //  console.log('Inside subscribe event');

            
            const callbackFunction = $A.getCallback(function(payload){
                //component.set("v.expenseslist", payload);
                let expenses = component.get('v.expenses');
                const deleteId = payload.detail.record.Id;
               // console.log('###'+deleteId);
                for(let i = 0; i < expenses.length; i++){
                    console.log(expenses[i].Id);
                    if(expenses[i].Id === deleteId) {
                        expenses.splice(i, 1);
                        break;
                    }
                }
                component.set('v.expenses', expenses);
            });
            pubsubModule.registerListener('pubsubdeleteclickinlwc', callbackFunction);
    },
    handeleteclick: function(component, event, helper) {
        const record = event.getParam("record");
        //console.log(record.Id);
        let expenses = component.get('v.expenses');
        for(let i = 0; i < expenses.length; i++){
            //console.log(expenses[i].Id);
            if(expenses[i].Id === record.Id) {
                expenses.splice(i, 1);
            }
        }
        component.set('v.expenses', expenses);
       // console.log(expenses);

    }
})