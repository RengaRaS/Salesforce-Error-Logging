public with sharing class LogWiredApexErrors {

    @AuraEnabled(cacheable=true)
    public static Account getAccountDetails(String recordId){
        try{
            Account accRecord = [Select Id, Active__c from Account where Id =: recordId WITH SECURITY_ENFORCED];
            //System.QueryException will be thrown if the user doesnt have FLS for the field Active__c
            
            //Above is just an example of exception from getting triggered.  There can be scenarios where a post processing of a query result can result in an exception
            return accRecord;
        }catch(Exception ex){
            ErrorWrap objError = new ErrorWrap(ex.getMessage() + '-' + ex.getstacktracestring(), 'LogWiredApexErrors-getAccountDetails()', recordId);
            throw new AurahandledException(JSON.serialize(objError));
        }
    }
    
    //An inner wrapper class to hold details about the exception
    public Class ErrorWrap{
        public String errorDescription;
        public String errorComponent;
        public String objectId;
        ErrorWrap(String errorDescription, String errorComponent, String objectId){
            this.errorDescription = errorDescription;
            this.errorComponent = errorComponent;
            this.objectId = objectId;
        }
    }
}
