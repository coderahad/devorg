({
    clickCreate : function(component, event, helper) {
     let validExpense = component.find('expenseform').reduce(function(validSofar, inputCmp){
        inputCmp.showHelpMessageIfInvalid();
        return validSofar && inputCmp.get('v.validity').valid;
     }, true);
     if(validExpense) {
        let newExpense = component.get('v.newExpense');
        console.log(`newExpense===> ${newExpense.Date__c}`);
        helper.createExpense(component, newExpense);
     }
    }
})