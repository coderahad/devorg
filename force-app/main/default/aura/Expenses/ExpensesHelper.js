({
    saveExpense: function(component, expense, callback){
        let action = component.get("c.saveExpense");
        action.setParams({
            "newExp": expense
        });
        if(callback) {
            action.setCallback(this, callback);
        }
        $A.enqueueAction(action);
    },
    createExpense: function(component, payload){
        this.saveExpense(component, payload, function(response){
            let state = response.getState();
            if(state === 'SUCCESS'){
                let expenses = component.get("v.expenses");
                expenses.push(response.getReturnValue());
                component.set("v.expenses", expenses);
            }
        })
        // let action = component.get("c.saveExpense");
        // action.setParams({
        //     "expense": payload
        // });
        // console.log(action);
        // action.setCallback(this, function(response){
        //     let state = response.getState();
        //     console.log(state);
        //     if(state === 'SUCCESS') {
        //         let expenses = component.get('v.expenses');
        //         expenses.push(response.getReturnValue());
        //         console.log('Inside action'+expenses);
        //         component.set('v.expenses', expenses);

        //     }
        // });
        // $A.enqueueAction(action); 

    }
})