({
    createExpense : function(component, payload) {
        // let action = component.get('c.saveExpense');
        // action.setParams({ "newExp": payload});
        // action.setCallback(this, function(response){
        //      let status = response.getState();
        //      console.log(status);
        // });
        // $A.enqueueAction(action);
        // let expense = component.get('v.newExpense');
        let createEvent = component.getEvent('createExpense');
        console.log('EEE'+payload.Name);
        createEvent.setParams({"expense": payload});
        createEvent.fire();
    }
})