public class Utility {
	
    public static void createTask() {
               	 Task objTask = new Task(); 
                 // objTask.OwnerId = objLead.OwnerId;
                 objTask.Subject = 'From Apex 2';
                 objTask.Priority = 'Normal';
                 objTask.Status = 'Not Started';
                 objTask.Description = 'This is a test task from Apex 2';
                 objTask.WhoID = '0030o00002gpruiAAA';
                 //lstTask.add(objTask);
                
        insert objTask;
    }
    
    public static void createAttendeeTask(Id attendeeId) {
               	 Task objTask = new Task(); 
                 // objTask.OwnerId = objLead.OwnerId;
                 objTask.Subject = 'This is a VIP Attendee';
                 objTask.Priority = 'Normal';
                 objTask.Status = 'Not Started';
                 objTask.Description = 'This is a test task from Apex 3';
                 objTask.WhatId = attendeeId;
                 //objTask.WhoID = '0030o00002gpruiAAA';
                 //lstTask.add(objTask);
                
        insert objTask;
    }
    
}

/*
class Task {
    public String Subject {get; set;}
	
    public Task() {
        
    }   
    
    public save() {
        
    }
    
    public delete() {
        
    }
}
*/

//Map<String,Schema.SObjectField> m = Schema.getGlobalDescribe().get('Account').getDescribe().fields.getMap();
//system.debug(' Map 1 '+m.Values());