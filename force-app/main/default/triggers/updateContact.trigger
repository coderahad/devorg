trigger updateContact on Attendee__c (before update, after update) {
  System.debug(Trigger.new);
  System.debug(Trigger.old);
    
    if(Trigger.isBefore && Trigger.isUpdate) {
      for(Attendee__c att: Trigger.new) {
        if(att.Purchase_Source__c == 'Facebook') {
           att.Ticket_Type__c = 'General';
        }
      }        
    }  
    
    if(Trigger.isAfter && Trigger.isUpdate) {
      for(Attendee__c att: Trigger.new) {
        if(att.Ticket_Type__c == 'VIP') {
           Utility.createAttendeeTask(att.id);
        }
      }            	
    }
    
}