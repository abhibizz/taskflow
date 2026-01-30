export type AuditEvent = {
    id: string;
    actorId: string;
    action: string;
    targetId?: string;
    metadata?: any;
    timestamp: Date;
    severity: 'INFO' | 'WARNING' | 'CRITICAL';
};

class AuditLogger {
    private logs: AuditEvent[] = [];

    log(actorId: string, action: string, severity: 'INFO' | 'WARNING' | 'CRITICAL' = 'INFO', metadata?: any) {
        const event: AuditEvent = {
            id: Math.random().toString(36).substr(2, 9),
            actorId,
            action,
            metadata,
            timestamp: new Date(),
            severity
        };
        this.logs.unshift(event);
        console.log(`[AUDIT] ${severity}: User ${actorId} performed ${action}`, metadata || '');
    }

    getLogs(limit = 50) {
        return this.logs.slice(0, limit);
    }

    getLogsByActor(actorId: string) {
        return this.logs.filter(log => log.actorId === actorId);
    }
}

export const auditLogger = new AuditLogger();
