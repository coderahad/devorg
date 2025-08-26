public with sharing class ExpenseController {
    @AuraEnabled
    public static Expense__c saveExpense(Expense__c newExp) {
        System.debug(newExp);
        upsert newExp;
        return newExp;
    }
    @AuraEnabled
    public static List<Expense__c> getExpense(){
        List<Expense__c> expenseList = [SELECT Name, Date__c, Description__c, Amount__c FROM Expense__c];
        return expenseList;
    }
}