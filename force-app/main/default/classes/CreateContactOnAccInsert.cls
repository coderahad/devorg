public class CreateContactOnAccInsert {   
    public static void createContact(List<Account> accList) {
        List<Contact> conList = new List<Contact>();
        for(Integer i=0; i < accList.size(); i++) {
            Contact con = new Contact(LastName='Test'+i, AccountId=accList[i].Id);
            conList.add(con);
        }
        insert conList;        
    }
}