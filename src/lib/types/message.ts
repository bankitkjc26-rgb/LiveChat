import { IBot } from "./bot";
import { IFile } from "./file";
import { IFormValue } from "./form-value";
import { IScenario } from "./scenario";
import { EScenarioNodeType, IScenarioNode } from "./scenario-node";
import { IUser } from "./user";
import { IVisitor } from "./visitors";

export enum ESenderType {
  USER = "User",
  VISITOR = "Visitor",
  BOT = "Bot",
}

export enum EContentType {
  TEXT = "text",
  ATTACHMENT = "attachment",
  NOTIFICATION = "notification",
  SCENARIO = "scenario",
  SELECTED_SCENARIO = "selected_scenario",
  SCENARIO_NODE = "scenario_node",
  EXECUTED_SCENARIO_NODE = "executed_scenario_node",
}

export type ISenderUnion =
  | {
      sender: IUser;
      senderType: ESenderType.USER;
    }
  | {
      sender: IVisitor;
      senderType: ESenderType.VISITOR;
    }
  | {
      sender: IBot;
      senderType: ESenderType.BOT;
    };

// Base types
type IBaseMessage = {
  _id: string;
  conversationId: string;
  clientMessageId: string;
  seq: number;
  createdAt: string;
} & ISenderUnion;

// Content types
type ITextContent = { content: string; contentType: EContentType.TEXT };
type INotificationContent = { content: string; contentType: EContentType.NOTIFICATION };
type ISelectedScenarioContent = { content: IScenario; contentType: EContentType.SELECTED_SCENARIO };
type IScenarioNodeContent = { content: IScenarioNode; contentType: EContentType.SCENARIO_NODE };

type IAttachmentContent<T extends IFile | File> = {
  content: { text: string; files: T[]; images: T[] };
  contentType: EContentType.ATTACHMENT;
};

type IScenarioContent = {
  content: { text: string; scenarios: IScenario[] };
  contentType: EContentType.SCENARIO;
};

type IExecutedScenarioNodeContent = {
  content:
    | { nextNodeId: string | null; type: EScenarioNodeType.SELECT; value: string }
    | { nextNodeId: string | null; type: EScenarioNodeType.FORM; values: IFormValue[] };
  contentType: EContentType.EXECUTED_SCENARIO_NODE;
};

// Main message types
export type IContentMessage =
  | ITextContent
  | IAttachmentContent<IFile>
  | INotificationContent
  | IScenarioContent
  | ISelectedScenarioContent
  | IScenarioNodeContent
  | IExecutedScenarioNodeContent;

export type IMessage = IBaseMessage & IContentMessage;

export type ICreateMessage = IContentMessage & {
  conversationId: string;
  clientMessageId: string;
};

export type ICreateMessageContent =
  | ITextContent
  | IAttachmentContent<File>
  | INotificationContent
  | IScenarioContent
  | ISelectedScenarioContent
  | IScenarioNodeContent
  | IExecutedScenarioNodeContent;
