public with sharing class practice {
    public practice() {
        System.debug('Hello. apex first class');
    }
    
    public static void showAccount() {
        List<Account> listAccount = new List<Account>();

		for(Account acct : [SELECT Id, Name FROM Account]) {
    		listAccount.add(acct);
		}

		System.debug(listAccount .size()); 			
    }

    public void showMessage() {
        System.debug('message showing');
    }
}