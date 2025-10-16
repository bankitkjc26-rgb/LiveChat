import { IForm } from "./form";

export enum EScenarioNodeType {
  MESSAGE = "message",
  SELECT = "select",
  FORM = "form",
}

export interface IScenarioNodeOption {
  _id: string;
  label: string;
  nextNodeId: string | null;
  nextNode: IScenarioNode | null;
}

export interface IScenarioNode {
  _id: string;
  scenarioId: string;
  order: number;
  nodeType: EScenarioNodeType;
  message: string | null;
  options: IScenarioNodeOption[] | null;
  nextNodeId: string | null;
  nextNode: IScenarioNode | null;
  formId: string | null;
  form: IForm | null;
  createdAt: string;
  updatedAt: string;
}
