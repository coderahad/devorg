import { LightningElement, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';

export default class StudyStopwatch extends LightningElement {
    @track elapsedTime = 0;
    @track isRunning = false;
    @track showForm = false;

    timerInterval;
    startTime;
    pausedTime;

    connectedCallback() {
        const savedState = JSON.parse(localStorage.getItem('studyStopwatchState'));
        if (savedState) {
            this.isRunning = savedState.isRunning;
            this.startTime = savedState.startTime;
            this.pausedTime = savedState.pausedTime;
            this.elapsedTime = savedState.elapsedTime || 0;
        }
    }


    saveState() {
        localStorage.setItem('studyStopwatchState', JSON.stringify({
            isRunning: this.isRunning,
            startTime: this.startTime,
            pausedTime: this.pausedTime,
            elapsedTime: this.elapsedTime
        }));
    }

    startTimer() {
        this.startTime = Date.now();
        this.elapsedTime = 0;
        this.isRunning = true;
        this.runInterval();
        this.saveState();
    }

    pauseTimer() {
        this.isRunning = false;
        this.pausedTime = Date.now(); 
        clearInterval(this.timerInterval);
        this.saveState();
    }


    resumeTimer() {
        this.startTime = Date.now() - this.elapsedTime;
        this.isRunning = true;
        this.runInterval();
        this.saveState();
    }


    resetTimer() {
        clearInterval(this.timerInterval);
        this.elapsedTime = 0;
        this.isRunning = false;
        localStorage.removeItem('studyStopwatchState');
    }

    runInterval() {
        clearInterval(this.timerInterval);
        this.timerInterval = setInterval(() => {
            this.elapsedTime = Date.now() - this.startTime;
            this.saveState();
        }, 1000);
    }

    get formattedTime() {
        let totalSeconds = Math.floor(this.elapsedTime / 1000);
        let hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
        let minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
        let seconds = String(totalSeconds % 60).padStart(2, '0');
        return `${hours}:${minutes}:${seconds}`;
    }

    openForm() {
        this.showForm = true;
    }

    closeForm() {
        this.showForm = false;
    }

    get sessionDurationMinutes() {
        return Math.floor(this.elapsedTime / 60000);
    }

    handleRecordSuccess() {
        this.dispatchEvent(new ShowToastEvent({
                title: 'Success',
                message: 'Study Log saved successfully!',
                variant: 'success'
            }));
        this.showForm = false;
        this.resetTimer();
    }
    
    handleRecordError(event) {
        this.dispatchEvent(new ShowToastEvent({
                title: 'Error',
                message: event.detail.message,
                variant: 'error'
            }));
    }

    get todayDate() {
        // Format date as YYYY-MM-DD or any desired format
        const dt = new Date();
        return dt.toISOString().split('T')[0]; // gives '2025-08-12' format, works well for date inputs
    }

}