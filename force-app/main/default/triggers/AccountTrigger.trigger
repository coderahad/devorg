trigger AccountTrigger on Account (after insert) {
    System.debug(Trigger.New.size());
 //  CreateContactOnAccInsert.createContact(Trigger.new);
}