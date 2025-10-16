export interface IDashboardData {
  conversations: {
    processed: number;
    waiting: number;
  };
  agents: {
    online: number;
  };
  averageResponseTimeSeconds: number;
  customerFeedbackInDay: {
    like: number;
    dislike: number;
    neutral: number;
    total: number;
  };
  chatStatusInDay: {
    processing: number;
    waiting: number;
    done: number;
  };
  metrics: {
    averageResponseTimeTrendInDay: AverageResponseTime[];
    doneConversationInMonth: DoneConversation[];
  };
}

interface AverageResponseTime {
  time: string;
  valueSeconds: number;
}

interface DoneConversation {
  day: number;
  count: number;
}
