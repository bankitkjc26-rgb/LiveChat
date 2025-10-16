export interface IPermission {
  _id: string;
  permissionCode: string;
  permissionName: string;
}

export enum EPermission {
  USERS_VIEW_ALL = "users:view-all",

  USERS_CREATE = "users:create",
  USERS_UPDATE_ALL = "users:update-all",
  USERS_UPDATE_OWN = "users:update-own",
  USERS_DELETE_ALL = "users:delete-all",
  USERS_DELETE_OWN = "users:delete-own",

  WIDGET_SETTINGS_VIEW_ALL = "widget-settings:view-all",
  WIDGET_SETTINGS_CREATE = "widget-settings:create",
  WIDGET_SETTINGS_UPDATE_ALL = "widget-settings:update-all",
  WIDGET_SETTINGS_DELETE_ALL = "widget-settings:delete-all",

  ROLES_VIEW_ALL = "roles:view-all",
  ROLES_CREATE = "roles:create",
  ROLES_UPDATE_ALL = "roles:update-all",
  ROLES_DELETE_ALL = "roles:delete-all",

  PERMISSIONS_VIEW_ALL = "permissions:view-all",

  CONVERSATIONS_VIEW_ALL = "conversations:view-all",
  CONVERSATIONS_VIEW_OWN = "conversations:view-own",
  CONVERSATIONS_VIEW_QUEUE = "conversations:view-queue",
  CONVERSATIONS_VIEW_INVITED = "conversations:view-invited",
  CONVERSATIONS_CREATE = "conversations:create",
  CONVERSATIONS_UPDATE_ALL = "conversations:update-all",
  CONVERSATIONS_UPDATE_OWN = "conversations:update-own",
  CONVERSATIONS_DELETE_ALL = "conversations:delete-all",
  CONVERSATIONS_DELETE_OWN = "conversations:delete-own",
  CONVERSATIONS_ASSIGN_FOR_ALL_AGENTS = "conversations:assign-for-all-agents",
  CONVERSATIONS_ASSIGN_FOR_MYSELF = "conversations:assign-for-myself",

  SESSIONS_VIEW_OWN = "sessions:view-own",

  WHITELIST_VIEW_ALL = "whitelist:view-all",
  WHITELIST_CREATE = "whitelist:create",
  WHITELIST_UPDATE_ALL = "whitelist:update-all",
  WHITELIST_DELETE_ALL = "whitelist:delete-all",

  DASHBOARD_VIEW_ALL = "dashboard:view-all",
  DASHBOARD_VIEW_OWN = "dashboard:view-own",

  AUTO_REPLY_SETTINGS_VIEW_ALL = "auto-reply-settings:view-all",
  AUTO_REPLY_SETTINGS_UPDATE_ALL = "auto-reply-settings:update-all",

  CONVERSATION_FEEDBACK_FORM_UPDATE_ALL = "conversation-feedback-form:update-all",
  CONVERSATION_FEEDBACK_RESPONSES_VIEW_ALL = "conversation-feedback-responses:view-all",

  ASSIGNMENT_MODE_SETTINGS_VIEW_ALL = "assignment-mode-settings:view-all",
  ASSIGNMENT_MODE_SETTINGS_UPDATE_ALL = "assignment-mode-settings:update-all",

  ASSIGNMENT_HISTORY_VIEW_ALL = "assignment-history:view-all",
}
