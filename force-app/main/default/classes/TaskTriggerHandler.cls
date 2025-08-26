public class TaskTriggerHandler{
    //public static Id currentProjectId = apexpages.currentpage().getparameters().get('id');
    public static Boolean disableTrigger = false;
    public static void progressCount(List<Task__c> tasks) {
        System.debug('inside progresss count');
        if(!tasks.isEmpty()) {
            countCalc(tasks);             
        } 
    }  
    
    public static void progressCountDelete(List<Task__c> tasks) {
        if(!tasks.isEmpty()) {
            
            countCalc(tasks);             
            
        }
        
        System.debug('Inside progress count 2');
    }
    
    public static void countCalc(List<Task__c> tasks) {
        
        if(tasks.size() > 0 && tasks[0].Project__c != null) {
            List<Task__c> taskList = [SELECT Id , Project__r.Id, Project__r.RecordTypeID, Project__r.Total_Pages__c , Task_Value__c, Status__c, Number_of_Pages__c FROM Task__c WHERE Project__r.Id = :tasks[0].Project__c];
            System.debug(taskList);
            Integer numOftask = taskList.size();
            System.debug(numOftask);
            Integer totalTaskValue = 0;
            Integer completedTaskValue = 0;
            Integer completionpercentage;
            
           // System.debug(taskList[0].Project__r.RecordTypeId);
            if(!taskList.isEmpty()) {
                if(taskList[0].Project__r.RecordTypeId == '012GB0000018JczYAE') {
                    totalTaskValue = Integer.valueof(taskList[0].Project__r.Total_Pages__c);
                    //taskList[0].Task_Value__c = taskList[0].Number_of_Pages__c;
                    For(Task__c t: taskList) {
                        if(t.Status__c == 'Completed') {
                            completedTaskValue += Integer.valueof(t.Number_of_Pages__c);         
                        }
                    }
                } else if(taskList[0].Project__r.RecordTypeId == null || taskList[0].Project__r.RecordTypeId == '012GB0000018JdmYAE') {
                    For(Task__c t: taskList) {
                        System.debug(t.Task_Value__c);
                        totalTaskValue += Integer.valueof(t.Task_Value__c);
                        if(t.Status__c == 'Completed') {
                            completedTaskValue += Integer.valueof(t.Task_Value__c);         
                        }
                    }
                }
            }
            
            System.debug(totalTaskValue);
            System.debug(completedTaskValue);
            if(totalTaskValue != 0) {
                completionpercentage = (Integer)Math.floor(((Decimal)completedTaskValue / totalTaskValue) * 100);
            }
            System.debug(completionpercentage); 
            Project__c proj = new Project__c(Id = tasks[0].Project__c, Percentage_of_Project_Completion__c = String.valueof(completionpercentage));
            update proj;
        }
    }
}