trigger TaskTrigger on Task__c (after insert, after update, after delete) {
    
    if(TaskTriggerHandler.disableTrigger == True || FeatureManagement.checkPermission('Bypass_Triggers')) return;
    if(Trigger.isAfter){
        if(Trigger.isDelete) {
            TaskTriggerHandler.progressCountDelete(Trigger.old);    
        }
        if(Trigger.isInsert || Trigger.isUpdate) {
            TaskTriggerHandler.progressCount(Trigger.new);    
        }   
    }
}