import { LightningElement, wire} from 'lwc';
import ERROR_LOG_OBJECT from '@salesforce/schema/Error_Log__c';
import { createRecord } from 'lightning/uiRecordApi';
import getAccountDetails from '@salesforce/apex/LogWiredApexErrors.getAccountDetails';

export default class logWiredLwcErrors extends LightningElement {

    recordId;

    //A wired cacheable method to retrieve data
    @wire(getAccountDetails,{recordId: '$recordId'})
    wiredProvider({ error, data }) {
       
        if (data) {
            //Implement your valid response handling logic
        }else if(error) {
            this.insertErrorLog(error.body.message);
        }
    }

    //parse the error thrown from apex, bind it to the error log object and insert error into salesforce using LWC DML
    //Implement this in a generic js component and import it, as this logic can be reused across multiple components
    insertErrorLog(errorMessage){
        let parsedError = errorMessage && errorMessage.length > 0 ? JSON.parse(errorMessage) : null;
        if(parsedError != null){
            let errorLogObj = {};
            errorLogObj.Error_Description__c = errorMessage.errorDescription;
            errorLogObj.Record_Id__c = errorMessage.objectId;
            errorLogObj.Error_Component__c = errorMessage.errorComponent;
            errorLogObj.Error_Date_Time__c = new Date();

            const fields = errorLogObj;
            const recordInput = { apiName: ERROR_LOG_OBJECT.objectApiName, fields };
            createRecord(recordInput);//Standard LWC method within the uiRecordApi to insert data into an object
        }
    }

}
