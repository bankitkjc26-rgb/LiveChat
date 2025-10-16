export enum EAlgorithmAutoMode {
  ROUND_ROBIN = "round_robin",
  LEAST_BUSY = "least_busy",
}

export enum EAssignmentMode {
  MANUAL = "manual",
  AUTO = "auto",
}

export interface IAssignmentModeSetting {
  _id: string;
  mode: EAssignmentMode;
  algorithmAutoMode: EAlgorithmAutoMode;
  maxConversationProcessingPerAgent: number;
  maxWaitingTimeForAgent: number;
}
