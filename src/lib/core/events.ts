type EventHandler = (payload: any) => void;

class EventBus {
    private handlers: Record<string, EventHandler[]> = {};

    subscribe(event: string, handler: EventHandler) {
        if (!this.handlers[event]) {
            this.handlers[event] = [];
        }
        this.handlers[event].push(handler);
    }

    publish(event: string, payload: any) {
        console.log(`[EVENT BUS] Published: ${event}`, payload);
        if (this.handlers[event]) {
            this.handlers[event].forEach(handler => handler(payload));
        }
    }
}

export const eventBus = new EventBus();

// System Events
export const EVENTS = {
    TASK_CREATED: 'task.created',
    TASK_COMPLETED: 'task.completed',
    USER_INVITED: 'user.invited',
    SHIFT_COVERAGE_LOW: 'shift.coverage_low'
};
