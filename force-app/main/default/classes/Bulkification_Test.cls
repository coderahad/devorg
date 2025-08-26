@isTest
public class Bulkification_Test {
    // This test shows the AccountTrigger chunks records for every 200 records The Trigger.new.size() is max 200
    @isTest
    public static void bulkificationTest2(){
        List<Account> accList = new List<Account>();
        for(Integer i =0; i < 1000; i++){
            Account acc = new Account(Name='Test acc'+i);
            accList.add(acc);
        }
        insert accList;
    }
}