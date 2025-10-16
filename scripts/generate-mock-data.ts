import { fakerVI } from "@faker-js/faker";
import fs from "fs";
import path from "path";

// Đặt locale ngẫu nhiên cho faker
fakerVI.seed(123); // Dùng seed để có data nhất quán

// Import các interface từ types
import { IConversation as IConversationAPI, EConversationStatus } from "../src/lib/types/conversations";
import { IVisitor } from "../src/lib/types/visitors";
import { IUser } from "../src/lib/types/user";
import { IBot } from "../src/lib/types/bot";
import { IMessage, ESenderType, EContentType } from "../src/lib/types/message";
import { IRole } from "../src/lib/types/role";
import { IPermission } from "../src/lib/types/permission";
import { IScenario } from "../src/lib/types/scenario";
import { IScenarioNode, IScenarioNodeOption, EScenarioNodeType } from "../src/lib/types/scenario-node";
import { IForm } from "../src/lib/types/form";
import { IFormField, EInputType } from "../src/lib/types/form-field";

type IConversation = IConversationAPI & {
  messages: IMessage[];
};

// Global data storage để maintain relationships
const globalData = {
  roles: [] as IRole[],
  permissions: [] as IPermission[],
  users: [] as IUser[],
  visitors: [] as IVisitor[],
  bots: [] as IBot[],
  conversations: [] as IConversation[],
  scenarios: [] as IScenario[],
  scenarioNodes: [] as IScenarioNode[],
  forms: [] as IForm[],
  formFields: [] as IFormField[],
};

/**
 * Load existing permissions data
 */
const loadExistingPermissions = (): IPermission[] => {
  const permissionsPath = path.join(__dirname, "../public/__mocks__/permissions.json");

  if (fs.existsSync(permissionsPath)) {
    const permissionsData = fs.readFileSync(permissionsPath, "utf-8");
    const permissions = JSON.parse(permissionsData) as IPermission[];
    globalData.permissions = permissions;
    console.log(`✅ Đã load ${permissions.length} permissions từ file có sẵn`);
    return permissions;
  } else {
    console.log("⚠️ Không tìm thấy file permissions.json, tạo permissions mặc định...");
    const defaultPermissions: IPermission[] = [
      {
        _id: "perm-001",
        permissionCode: "users:view-all",
        permissionName: "Xem tất cả người dùng",
      },
      {
        _id: "perm-002",
        permissionCode: "users:create",
        permissionName: "Tạo người dùng",
      },
      {
        _id: "perm-003",
        permissionCode: "conversations:view-all",
        permissionName: "Xem tất cả cuộc hội thoại",
      },
      {
        _id: "perm-004",
        permissionCode: "conversations:update-all",
        permissionName: "Cập nhật tất cả cuộc hội thoại",
      },
    ];
    globalData.permissions = defaultPermissions;
    return defaultPermissions;
  }
};

/**
 * Create mock roles data
 */
const createMockRoles = (): IRole[] => {
  const roles: IRole[] = [
    {
      _id: "role-001",
      name: "Super Admin",
      permissions: globalData.permissions, // Tất cả quyền
      isDefault: false,
      createdAt: fakerVI.date.recent().toISOString(),
      updatedAt: fakerVI.date.recent().toISOString(),
    },
    {
      _id: "role-002",
      name: "Admin",
      permissions: globalData.permissions.filter(
        (p) => !["users:delete-all", "roles:create"].includes(p.permissionCode),
      ),
      isDefault: false,
      createdAt: fakerVI.date.recent().toISOString(),
      updatedAt: fakerVI.date.recent().toISOString(),
    },
    {
      _id: "role-003",
      name: "Agent",
      permissions: globalData.permissions.filter((p) =>
        ["conversations:view-all", "conversations:update-all"].includes(p.permissionCode),
      ),
      isDefault: true,
      createdAt: fakerVI.date.recent().toISOString(),
      updatedAt: fakerVI.date.recent().toISOString(),
    },
    {
      _id: "role-004",
      name: "User",
      permissions: globalData.permissions.filter((p) => ["conversations:view-all"].includes(p.permissionCode)),
      isDefault: false,
      createdAt: fakerVI.date.recent().toISOString(),
      updatedAt: fakerVI.date.recent().toISOString(),
    },
  ];

  globalData.roles = roles;
  return roles;
};

/**
 * Create mock users data
 */
const createMockUsers = (): IUser[] => {
  const users: IUser[] = [];

  // Tạo 1 Super Admin
  users.push({
    _id: "user-001",
    fullName: "Super Admin",
    email: "superadmin@klive.com",
    avatarUrl: fakerVI.image.avatar(),
    username: "superadmin",
    role: globalData.roles.find((r) => r.name === "Super Admin") || null,
    isFirstLogin: false,
    isDefault: true,
    createdAt: fakerVI.date.recent().toISOString(),
    updatedAt: fakerVI.date.recent().toISOString(),
  });

  // Tạo 2 Admin
  for (let i = 0; i < 2; i++) {
    users.push({
      _id: `user-${String(i + 2).padStart(3, "0")}`,
      fullName: fakerVI.person.fullName(),
      email: fakerVI.internet.email(),
      avatarUrl: fakerVI.image.avatar(),
      username: fakerVI.internet.username(),
      role: globalData.roles.find((r) => r.name === "Admin") || null,
      isFirstLogin: fakerVI.datatype.boolean(0.3),
      isDefault: false,
      createdAt: fakerVI.date.recent().toISOString(),
      updatedAt: fakerVI.date.recent().toISOString(),
    });
  }

  // Tạo 10 Agent
  for (let i = 0; i < 10; i++) {
    users.push({
      _id: `user-${String(i + 4).padStart(3, "0")}`,
      fullName: fakerVI.person.fullName(),
      email: fakerVI.internet.email(),
      avatarUrl: fakerVI.image.avatar(),
      username: fakerVI.internet.username(),
      role: globalData.roles.find((r) => r.name === "Agent") || null,
      isFirstLogin: fakerVI.datatype.boolean(0.2),
      isDefault: false,
      createdAt: fakerVI.date.recent().toISOString(),
      updatedAt: fakerVI.date.recent().toISOString(),
    });
  }

  // Tạo 5 User
  for (let i = 0; i < 5; i++) {
    users.push({
      _id: `user-${String(i + 14).padStart(3, "0")}`,
      fullName: fakerVI.person.fullName(),
      email: fakerVI.internet.email(),
      avatarUrl: fakerVI.image.avatar(),
      username: fakerVI.internet.username(),
      role: globalData.roles.find((r) => r.name === "User") || null,
      isFirstLogin: fakerVI.datatype.boolean(0.4),
      isDefault: false,
      createdAt: fakerVI.date.recent().toISOString(),
      updatedAt: fakerVI.date.recent().toISOString(),
    });
  }

  globalData.users = users;
  return users;
};

/**
 * Create mock bots data
 */
const createMockBots = (): IBot[] => {
  const bots: IBot[] = [
    {
      _id: "klive-bot",
      fullName: "KLIVE BOT",
      avatarUrl: null,
      description: "Bot hỗ trợ khách hàng chính của KLIVE",
      type: "system",
      createdAt: fakerVI.date.recent({ days: 30 }).toISOString(),
      updatedAt: fakerVI.date.recent({ days: 5 }).toISOString(),
    },
    {
      _id: "ai-assistant",
      fullName: "AI Assistant",
      avatarUrl: fakerVI.image.avatar(),
      description: "Trợ lý AI thông minh hỗ trợ khách hàng",
      type: "AI",
      createdAt: fakerVI.date.recent({ days: 20 }).toISOString(),
      updatedAt: fakerVI.date.recent({ days: 3 }).toISOString(),
    },
    {
      _id: "support-bot",
      fullName: "Support Bot",
      avatarUrl: null,
      description: "Bot hỗ trợ kỹ thuật",
      type: "system",
      createdAt: fakerVI.date.recent({ days: 15 }).toISOString(),
      updatedAt: fakerVI.date.recent({ days: 2 }).toISOString(),
    },
  ];

  globalData.bots = bots;
  return bots;
};

/**
 * Create mock visitors data từ danh sách conversations đã có
 */
const createMockVisitors = (): IVisitor[] => {
  const visitors: IVisitor[] = [];

  // Tạo visitors dựa trên conversations đã có
  globalData.conversations.forEach((conversation) => {
    visitors.push({
      _id: conversation.visitor._id,
      username: fakerVI.internet.username(),
      vip: fakerVI.datatype.boolean(0.2) ? fakerVI.lorem.word() : null,
      vipNumber: fakerVI.datatype.boolean(0.2) ? fakerVI.number.int({ min: 1, max: 1000 }) : null,
      fullName: conversation.visitor.fullName,
      avatarUrl: conversation.visitor.avatarUrl,
      isValidPhone: fakerVI.datatype.boolean(0.8),
      createdAt: fakerVI.date.recent({ days: 30 }).toISOString(),
      updatedAt: fakerVI.date.recent({ days: 5 }).toISOString(),
    });
  });

  globalData.visitors = visitors;
  return visitors;
};

/**
 * Create multiple messages for a conversation
 */
const createMockMessages = (conversationId: string, visitor: IVisitor, agentId?: string): IMessage[] => {
  const messageCount = fakerVI.number.int({ min: 80, max: 100 });
  const messages: IMessage[] = [];

  // Tạo messages theo timeline
  const startTime = fakerVI.date.recent({ days: 7 }); // Conversation bắt đầu trong 7 ngày qua

  // Lấy thông tin agent nếu có
  const agent = agentId ? globalData.users.find((u) => u._id === agentId) : null;

  // Lấy admin và super admin để có thể xen tin nhắn
  const admin = globalData.users.find((u) => u.role?.name === "Admin");
  const superAdmin = globalData.users.find((u) => u.role?.name === "Super Admin");

  if (!admin) {
    throw new Error("Admin user not found in mock data");
  }
  if (!superAdmin) {
    throw new Error("Super Admin user not found in mock data");
  }

  // Lấy bot chính
  const mainBot = globalData.bots.find((b) => b._id === "klive-bot");
  if (!mainBot) {
    throw new Error("Main bot not found in mock data");
  }

  for (let i = 0; i < messageCount; i++) {
    const seq = i + 1;

    // Tạo thời gian tăng dần cho messages
    const messageTime = new Date(startTime.getTime() + i * 1000 * 60 * fakerVI.number.int({ min: 1, max: 30 }));

    // Xác định sender dựa trên logic thực tế
    const random = Math.random();

    if (agent) {
      // Nếu có agent, messages có thể từ visitor, agent, bot, admin, hoặc super admin
      if (random < 0.45) {
        // 45% tin nhắn từ visitor (visitor luôn nhắn nhiều nhất)
        const message: IMessage = {
          _id: fakerVI.string.uuid(),
          conversationId,
          clientMessageId: fakerVI.string.uuid(),
          sender: visitor,
          senderType: ESenderType.VISITOR,
          seq,
          createdAt: messageTime.toISOString(),
          content: fakerVI.lorem.sentence(),
          contentType: EContentType.TEXT,
        };
        messages.push(message);
      } else if (random < 0.65) {
        // 20% tin nhắn từ agent
        const message: IMessage = {
          _id: fakerVI.string.uuid(),
          conversationId,
          clientMessageId: fakerVI.string.uuid(),
          sender: agent,
          senderType: ESenderType.USER,
          seq,
          createdAt: messageTime.toISOString(),
          content: fakerVI.lorem.sentence(),
          contentType: EContentType.TEXT,
        };
        messages.push(message);
      } else if (random < 0.8) {
        // 15% tin nhắn từ bot
        const message: IMessage = {
          _id: fakerVI.string.uuid(),
          conversationId,
          clientMessageId: fakerVI.string.uuid(),
          sender: mainBot,
          senderType: ESenderType.BOT,
          seq,
          createdAt: messageTime.toISOString(),
          content: fakerVI.lorem.sentence(),
          contentType: EContentType.TEXT,
        };
        messages.push(message);
      } else if (random < 0.9) {
        // 10% tin nhắn từ admin
        const message: IMessage = {
          _id: fakerVI.string.uuid(),
          conversationId,
          clientMessageId: fakerVI.string.uuid(),
          sender: admin,
          senderType: ESenderType.USER,
          seq,
          createdAt: messageTime.toISOString(),
          content: fakerVI.lorem.sentence(),
          contentType: EContentType.TEXT,
        };
        messages.push(message);
      } else {
        // 10% tin nhắn từ super admin
        const message: IMessage = {
          _id: fakerVI.string.uuid(),
          conversationId,
          clientMessageId: fakerVI.string.uuid(),
          sender: superAdmin,
          senderType: ESenderType.USER,
          seq,
          createdAt: messageTime.toISOString(),
          content: fakerVI.lorem.sentence(),
          contentType: EContentType.TEXT,
        };
        messages.push(message);
      }
    } else {
      // Nếu chưa có agent, messages từ visitor, bot, admin, và super admin
      if (random < 0.5) {
        // 50% tin nhắn từ visitor (visitor luôn nhắn nhiều nhất)
        const message: IMessage = {
          _id: fakerVI.string.uuid(),
          conversationId,
          clientMessageId: fakerVI.string.uuid(),
          sender: visitor,
          senderType: ESenderType.VISITOR,
          seq,
          createdAt: messageTime.toISOString(),
          content: fakerVI.lorem.sentence(),
          contentType: EContentType.TEXT,
        };
        messages.push(message);
      } else if (random < 0.7) {
        // 20% tin nhắn từ bot
        const message: IMessage = {
          _id: fakerVI.string.uuid(),
          conversationId,
          clientMessageId: fakerVI.string.uuid(),
          sender: mainBot,
          senderType: ESenderType.BOT,
          seq,
          createdAt: messageTime.toISOString(),
          content: fakerVI.lorem.sentence(),
          contentType: EContentType.TEXT,
        };
        messages.push(message);
      } else if (random < 0.85) {
        // 15% tin nhắn từ admin
        const message: IMessage = {
          _id: fakerVI.string.uuid(),
          conversationId,
          clientMessageId: fakerVI.string.uuid(),
          sender: admin,
          senderType: ESenderType.USER,
          seq,
          createdAt: messageTime.toISOString(),
          content: fakerVI.lorem.sentence(),
          contentType: EContentType.TEXT,
        };
        messages.push(message);
      } else {
        // 15% tin nhắn từ super admin
        const message: IMessage = {
          _id: fakerVI.string.uuid(),
          conversationId,
          clientMessageId: fakerVI.string.uuid(),
          sender: superAdmin,
          senderType: ESenderType.USER,
          seq,
          createdAt: messageTime.toISOString(),
          content: fakerVI.lorem.sentence(),
          contentType: EContentType.TEXT,
        };
        messages.push(message);
      }
    }
  }

  return messages;
};

/**
 * Create mock conversation data với trạng thái cụ thể
 */
const createMockConversation = (status?: EConversationStatus): IConversation => {
  const conversationId = fakerVI.string.uuid();

  // Tạo visitor mới cho mỗi conversation
  const visitor: IVisitor = {
    _id: `visitor-${fakerVI.string.uuid()}`,
    username: fakerVI.internet.username(),
    vip: fakerVI.datatype.boolean(0.2) ? fakerVI.lorem.word() : null,
    vipNumber: fakerVI.datatype.boolean(0.2) ? fakerVI.number.int({ min: 1, max: 1000 }) : null,
    fullName: fakerVI.person.fullName(),
    avatarUrl: fakerVI.datatype.boolean(0.7) ? fakerVI.image.avatar() : null,
    isValidPhone: fakerVI.datatype.boolean(0.8),
    createdAt: fakerVI.date.recent({ days: 30 }).toISOString(),
    updatedAt: fakerVI.date.recent({ days: 5 }).toISOString(),
  };

  // Logic phân bổ agent dựa trên status
  let agent: IUser | null = null;

  switch (status) {
    case EConversationStatus.WAITING:
      // Waiting: Không có agent
      agent = null;
      break;

    case EConversationStatus.QUEUED:
      // Queued: Không có agent
      agent = null;
      break;

    case EConversationStatus.INVITED:
      // Invited: Có agent được assign - Super Admin có tỷ lệ cao hơn
      const randomForInvited = Math.random();
      if (randomForInvited < 0.4) {
        // 40% tỷ lệ Super Admin trở thành agent được mời
        agent = globalData.users.find((u) => u.role?.name === "Super Admin") || null;
      } else {
        // 60% tỷ lệ các user khác (có thể là Admin, Agent, User)
        agent = fakerVI.helpers.arrayElement(globalData.users);
      }
      break;

    case EConversationStatus.PROCESSING:
      // Processing: Có agent đang xử lý - có thể là bất kỳ user nào
      agent = fakerVI.helpers.arrayElement(globalData.users);
      break;

    case EConversationStatus.DONE:
      // Done: Có agent - có thể là bất kỳ user nào
      agent = fakerVI.helpers.arrayElement(globalData.users);
      break;

    default:
      // Random status nếu không chỉ định
      const randomStatus = fakerVI.helpers.arrayElement([
        EConversationStatus.WAITING,
        EConversationStatus.QUEUED,
        EConversationStatus.INVITED,
        EConversationStatus.PROCESSING,
        EConversationStatus.DONE,
      ]);
      return createMockConversation(randomStatus);
  }

  // Tạo tất cả messages cho conversation
  const messages = createMockMessages(conversationId, visitor, agent?._id);

  // Lấy message cuối cùng
  const lastMessage = messages.length > 0 ? messages[messages.length - 1] : null;

  // Tạo lastReadSeq dựa trên có agent hay không
  const lastReadSeq = lastMessage ? fakerVI.number.int({ min: 0, max: lastMessage.seq }) : 0;

  // Tạo lastReadSeqPerUser nếu có agent
  const lastReadSeqPerUser: Record<string, number> = {};
  if (agent && lastMessage) {
    lastReadSeqPerUser[agent._id] = fakerVI.number.int({ min: 0, max: lastMessage.seq });
  }

  return {
    _id: conversationId,
    status:
      status ||
      fakerVI.helpers.arrayElement([
        EConversationStatus.WAITING,
        EConversationStatus.QUEUED,
        EConversationStatus.INVITED,
        EConversationStatus.PROCESSING,
        EConversationStatus.DONE,
      ]),
    lastReadSeq,
    lastReadSeqPerUser,
    lastMessage,
    lastMessageSeq: lastMessage?.seq || null,
    visitor,
    agent,
    ipAddress: fakerVI.datatype.boolean(0.8) ? fakerVI.internet.ip() : null,
    userAgent: fakerVI.datatype.boolean(0.9) ? fakerVI.internet.userAgent() : null,
    createdAt: fakerVI.date.recent({ days: 30 }).toISOString(),
    messages, // Thêm mảng messages
  };
};

/**
 * Create mock conversations data
 */
const createMockConversations = (): IConversation[] => {
  const conversations: IConversation[] = [];

  // Tạo conversations với tất cả trạng thái và số lượng khác nhau
  const STATUSES: EConversationStatus[] = [
    EConversationStatus.WAITING,
    EConversationStatus.QUEUED,
    EConversationStatus.INVITED,
    EConversationStatus.PROCESSING,
    EConversationStatus.DONE,
  ];

  // Số lượng conversations cho từng trạng thái (tất cả đều > 20 để có > 2 trang)
  const CONVERSATION_COUNTS = {
    [EConversationStatus.WAITING]: 35, // 3.5 trang
    [EConversationStatus.QUEUED]: 25, // 2.5 trang
    [EConversationStatus.INVITED]: 30, // 3 trang
    [EConversationStatus.PROCESSING]: 40, // 4 trang
    [EConversationStatus.DONE]: 45, // 4.5 trang
  };

  // Tạo conversations cho từng trạng thái
  STATUSES.forEach((status) => {
    const count = CONVERSATION_COUNTS[status];
    for (let i = 0; i < count; i++) {
      const conversation = createMockConversation(status);
      conversations.push(conversation);
    }
  });

  // Shuffle array để trộn các trạng thái
  for (let i = conversations.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [conversations[i], conversations[j]] = [conversations[j], conversations[i]];
  }

  globalData.conversations = conversations;
  return conversations;
};

/**
 * Create mock scenarios data
 */
const createMockScenarios = (): IScenario[] => {
  const scenarios: IScenario[] = [
    {
      _id: "scenario-001",
      code: "WELCOME",
      name: "Chào mừng khách hàng",
      description: "Kịch bản chào mừng khách hàng mới",
      tags: ["welcome", "greeting", "customer-service"],
      isActive: true,
      createdAt: fakerVI.date.recent({ days: 30 }).toISOString(),
      updatedAt: fakerVI.date.recent({ days: 5 }).toISOString(),
    },
    {
      _id: "scenario-002",
      code: "PRODUCT_INQUIRY",
      name: "Tư vấn sản phẩm",
      description: "Kịch bản tư vấn và hỗ trợ khách hàng về sản phẩm",
      tags: ["product", "inquiry", "support"],
      isActive: true,
      createdAt: fakerVI.date.recent({ days: 25 }).toISOString(),
      updatedAt: fakerVI.date.recent({ days: 5 }).toISOString(),
    },
    {
      _id: "scenario-003",
      code: "ORDER_SUPPORT",
      name: "Hỗ trợ đơn hàng",
      description: "Kịch bản hỗ trợ khách hàng về đơn hàng",
      tags: ["order", "support", "shipping"],
      isActive: true,
      createdAt: fakerVI.date.recent({ days: 20 }).toISOString(),
      updatedAt: fakerVI.date.recent({ days: 5 }).toISOString(),
    },
    {
      _id: "scenario-004",
      code: "COMPLAINT_HANDLING",
      name: "Xử lý khiếu nại",
      description: "Kịch bản xử lý khiếu nại và phản hồi từ khách hàng",
      tags: ["complaint", "feedback", "resolution"],
      isActive: true,
      createdAt: fakerVI.date.recent({ days: 15 }).toISOString(),
      updatedAt: fakerVI.date.recent({ days: 5 }).toISOString(),
    },
    {
      _id: "scenario-005",
      code: "TECHNICAL_SUPPORT",
      name: "Hỗ trợ kỹ thuật",
      description: "Kịch bản hỗ trợ kỹ thuật cho khách hàng",
      tags: ["technical", "support", "troubleshooting"],
      isActive: true,
      createdAt: fakerVI.date.recent({ days: 10 }).toISOString(),
      updatedAt: fakerVI.date.recent({ days: 5 }).toISOString(),
    },
    {
      _id: "scenario-006",
      code: "PROMOTION_INFO",
      name: "Thông tin khuyến mãi",
      description: "Kịch bản cung cấp thông tin về các chương trình khuyến mãi",
      tags: ["promotion", "discount", "offer"],
      isActive: false,
      createdAt: fakerVI.date.recent({ days: 5 }).toISOString(),
      updatedAt: fakerVI.date.recent({ days: 2 }).toISOString(),
    },
    {
      _id: "scenario-007",
      code: "ACCOUNT_SUPPORT",
      name: "Hỗ trợ tài khoản",
      description: "Kịch bản hỗ trợ các vấn đề về tài khoản khách hàng",
      tags: ["account", "login", "password"],
      isActive: true,
      createdAt: fakerVI.date.recent({ days: 3 }).toISOString(),
      updatedAt: fakerVI.date.recent({ days: 1 }).toISOString(),
    },
    {
      _id: "scenario-008",
      code: "REFUND_PROCESS",
      name: "Quy trình hoàn tiền",
      description: "Kịch bản hướng dẫn quy trình hoàn tiền cho khách hàng",
      tags: ["refund", "return", "money"],
      isActive: true,
      createdAt: fakerVI.date.recent({ days: 1 }).toISOString(),
      updatedAt: fakerVI.date.recent({ days: 1 }).toISOString(),
    },
  ];

  globalData.scenarios = scenarios;
  return scenarios;
};

/**
 * Create mock scenario nodes data
 */
const createMockScenarioNodes = (): IScenarioNode[] => {
  const nodes: IScenarioNode[] = [];
  let nodeIdCounter = 1;

  // Tạo nodes cho từng scenario
  globalData.scenarios.forEach((scenario) => {
    const scenarioNodes: IScenarioNode[] = [];
    const nodeCount = fakerVI.number.int({ min: 3, max: 8 });

    for (let i = 0; i < nodeCount; i++) {
      const nodeId = `node-${String(nodeIdCounter).padStart(3, "0")}`;
      const order = i + 1;

      // Xác định node type dựa trên thứ tự
      let nodeType: EScenarioNodeType;
      let message: string | null = null;
      let options: IScenarioNodeOption[] | null = null;
      let nextNodeId: string | null = null;

      if (i === 0) {
        // Node đầu tiên luôn là MESSAGE
        nodeType = EScenarioNodeType.MESSAGE;
        message = fakerVI.lorem.sentence();
        nextNodeId = `node-${String(nodeIdCounter + 1).padStart(3, "0")}`;
      } else if (i === nodeCount - 1) {
        // Node cuối cùng có thể là MESSAGE hoặc SELECT
        nodeType = fakerVI.helpers.arrayElement([EScenarioNodeType.MESSAGE, EScenarioNodeType.SELECT]);
        if (nodeType === EScenarioNodeType.MESSAGE) {
          message = fakerVI.lorem.sentence();
        } else {
          // Tạo options cho SELECT node
          const optionCount = fakerVI.number.int({ min: 2, max: 4 });
          options = [];
          for (let j = 0; j < optionCount; j++) {
            options.push({
              _id: fakerVI.string.uuid(),
              label: fakerVI.lorem.words(2),
              nextNodeId: null, // Node cuối cùng không có next node
              nextNode: null,
            });
          }
        }
      } else {
        // Node giữa có thể là MESSAGE, SELECT hoặc FORM
        nodeType = fakerVI.helpers.arrayElement([
          EScenarioNodeType.MESSAGE,
          EScenarioNodeType.SELECT,
          EScenarioNodeType.FORM,
        ]);

        if (nodeType === EScenarioNodeType.MESSAGE) {
          message = fakerVI.lorem.sentence();
          nextNodeId = `node-${String(nodeIdCounter + 1).padStart(3, "0")}`;
        } else if (nodeType === EScenarioNodeType.SELECT) {
          const optionCount = fakerVI.number.int({ min: 2, max: 5 });
          options = [];
          for (let j = 0; j < optionCount; j++) {
            options.push({
              _id: fakerVI.string.uuid(),
              label: fakerVI.lorem.words(2),
              nextNodeId: `node-${String(nodeIdCounter + 1).padStart(3, "0")}`,
              nextNode: null,
            });
          }
        } else {
          // FORM node
          message = fakerVI.lorem.sentence();
          nextNodeId = `node-${String(nodeIdCounter + 1).padStart(3, "0")}`;
        }
      }

      const node: IScenarioNode = {
        _id: nodeId,
        scenarioId: scenario._id,
        order,
        nodeType,
        message,
        options,
        nextNodeId,
        nextNode: null,
        formId: nodeType === EScenarioNodeType.FORM ? `form-${String(nodeIdCounter).padStart(3, "0")}` : null,
        form: null, // Sẽ được populate sau khi tạo forms
        createdAt: fakerVI.date.recent({ days: 30 }).toISOString(),
        updatedAt: fakerVI.date.recent({ days: 5 }).toISOString(),
      };

      scenarioNodes.push(node);
      nodeIdCounter++;
    }

    nodes.push(...scenarioNodes);
  });

  globalData.scenarioNodes = nodes;
  return nodes;
};

/**
 * Create mock forms data
 */
const createMockForms = (): IForm[] => {
  const forms: IForm[] = [];
  let formIdCounter = 1;

  // Tạo forms cho các FORM nodes
  const formNodes = globalData.scenarioNodes.filter((node) => node.nodeType === EScenarioNodeType.FORM);

  formNodes.forEach((node) => {
    const form: IForm = {
      _id: node.formId!,
      name: fakerVI.lorem.words(3),
      description: fakerVI.lorem.sentence(),
      isActive: fakerVI.datatype.boolean(0.8), // 80% tỷ lệ active
      createdAt: fakerVI.date.recent({ days: 30 }).toISOString(),
      updatedAt: fakerVI.date.recent({ days: 5 }).toISOString(),
      fields: [],
    };

    forms.push(form);
    formIdCounter++;
  });

  // Tạo thêm một số forms độc lập
  const additionalFormsCount = fakerVI.number.int({ min: 5, max: 10 });
  for (let i = 0; i < additionalFormsCount; i++) {
    const form: IForm = {
      _id: `form-${String(formIdCounter).padStart(3, "0")}`,
      name: fakerVI.lorem.words(3),
      description: fakerVI.lorem.sentence(),
      isActive: fakerVI.datatype.boolean(0.8),
      createdAt: fakerVI.date.recent({ days: 30 }).toISOString(),
      updatedAt: fakerVI.date.recent({ days: 5 }).toISOString(),
      fields: [],
    };

    forms.push(form);
    formIdCounter++;
  }

  globalData.forms = forms;
  return forms;
};

/**
 * Create mock form fields data
 */
const createMockFormFields = (): IFormField[] => {
  const formFields: IFormField[] = [];
  let fieldIdCounter = 1;

  // Tạo form fields cho tất cả forms
  globalData.forms.forEach((form) => {
    const fieldCount = fakerVI.number.int({ min: 2, max: 8 });

    for (let i = 0; i < fieldCount; i++) {
      const fieldId = `field-${String(fieldIdCounter).padStart(3, "0")}`;
      const order = i + 1;

      // Tạo field name và label
      const fieldNames = [
        "fullName",
        "email",
        "phone",
        "address",
        "company",
        "position",
        "message",
        "subject",
        "priority",
        "category",
        "rating",
        "feedback",
        "attachment",
      ];
      const fieldName = fakerVI.helpers.arrayElement(fieldNames);
      const label = fakerVI.lorem.words(2);

      // Xác định input type
      let inputType: EInputType;
      let options: string[] | null = null;

      switch (fieldName) {
        case "email":
          inputType = EInputType.EMAIL;
          break;
        case "phone":
          inputType = EInputType.PHONE;
          break;
        case "message":
        case "feedback":
          inputType = EInputType.TEXTAREA;
          break;
        case "priority":
        case "category":
          inputType = EInputType.SELECT;
          if (fieldName === "priority") {
            options = ["Thấp", "Trung bình", "Cao", "Khẩn cấp"];
          } else {
            options = ["Sản phẩm", "Dịch vụ", "Kỹ thuật", "Khiếu nại", "Khác"];
          }
          break;
        case "rating":
          inputType = EInputType.RATING;
          break;
        case "attachment":
          inputType = EInputType.ATTACHMENT;
          break;
        default:
          inputType = EInputType.TEXT;
          break;
      }

      const formField: IFormField = {
        _id: fieldId,
        formId: form._id,
        fieldName,
        label,
        inputType,
        required: fakerVI.datatype.boolean(0.7), // 70% tỷ lệ required
        options,
        order,
        createdAt: fakerVI.date.recent({ days: 30 }).toISOString(),
        updatedAt: fakerVI.date.recent({ days: 5 }).toISOString(),
      };

      formFields.push(formField);
      fieldIdCounter++;
    }
  });

  globalData.formFields = formFields;
  return formFields;
};

/**
 * Write data to JSON files
 */
const writeJsonFiles = () => {
  const outputDir = path.join(__dirname, "../public/__mocks__");

  // Create thư mục output nếu chưa có
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Danh sách các file cần ghi và data tương ứng
  const filesToWrite = [
    { filename: "roles.json", data: globalData.roles },
    { filename: "users.json", data: globalData.users },
    { filename: "bots.json", data: globalData.bots },
    { filename: "visitors.json", data: globalData.visitors },
    { filename: "conversations.json", data: globalData.conversations },
    { filename: "scenarios.json", data: globalData.scenarios },
    { filename: "scenario-nodes.json", data: globalData.scenarioNodes },
    { filename: "forms.json", data: globalData.forms },
    { filename: "form-fields.json", data: globalData.formFields },
  ];

  let writtenFiles = 0;
  let skippedFiles = 0;

  filesToWrite.forEach(({ filename, data }) => {
    const filePath = path.join(outputDir, filename);

    if (fs.existsSync(filePath)) {
      console.log(`⚠️ File ${filename} đã tồn tại, bỏ qua...`);
      skippedFiles++;
    } else {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
      console.log(`✅ Đã ghi file ${filename}`);
      writtenFiles++;
    }
  });

  console.log(`💾 Hoàn thành ghi file:`);
  console.log(`  - Đã ghi: ${writtenFiles} files`);
  console.log(`  - Đã bỏ qua: ${skippedFiles} files (đã tồn tại)`);
  console.log(`  - Thư mục: ${outputDir}`);
};

/**
 * Generate all mock data
 */
const generateMockData = () => {
  console.log("🚀 Bắt đầu tạo mock data...");

  console.log("📝 Load permissions...");
  loadExistingPermissions();

  console.log("📝 Tạo roles...");
  createMockRoles();
  console.log(`✅ Đã tạo ${globalData.roles.length} roles`);

  console.log("📝 Tạo users...");
  createMockUsers();
  console.log(`✅ Đã tạo ${globalData.users.length} users`);

  console.log("📝 Tạo bots...");
  createMockBots();
  console.log(`✅ Đã tạo ${globalData.bots.length} bots`);

  console.log("📝 Tạo conversations...");
  createMockConversations();
  console.log(`✅ Đã tạo ${globalData.conversations.length} conversations`);

  console.log("📝 Tạo visitors từ conversations...");
  createMockVisitors();
  console.log(`✅ Đã tạo ${globalData.visitors.length} visitors (1 visitor = 1 conversation)`);

  console.log("📝 Tạo scenarios...");
  createMockScenarios();
  console.log(`✅ Đã tạo ${globalData.scenarios.length} scenarios`);

  console.log("📝 Tạo scenario nodes...");
  createMockScenarioNodes();
  console.log(`✅ Đã tạo ${globalData.scenarioNodes.length} scenario nodes`);

  console.log("📝 Tạo forms...");
  createMockForms();
  console.log(`✅ Đã tạo ${globalData.forms.length} forms`);

  console.log("📝 Tạo form fields...");
  createMockFormFields();
  console.log(`✅ Đã tạo ${globalData.formFields.length} form fields`);

  // Thống kê messages
  const totalMessages = globalData.conversations.reduce((total, conv) => total + conv.messages.length, 0);
  const avgMessagesPerConversation = Math.round(totalMessages / globalData.conversations.length);
  console.log(`📊 Tổng số messages: ${totalMessages} (trung bình ${avgMessagesPerConversation} messages/conversation)`);

  // Thống kê conversations theo trạng thái
  const statusCount = globalData.conversations.reduce(
    (acc, conv) => {
      acc[conv.status] = (acc[conv.status] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  console.log("📊 Thống kê conversations theo trạng thái:");
  Object.entries(statusCount).forEach(([status, count]) => {
    console.log(`  - ${status}: ${count} conversations`);
  });

  // Thống kê users theo role
  const roleCount = globalData.users.reduce(
    (acc, user) => {
      const roleName = user.role?.name || "No Role";
      acc[roleName] = (acc[roleName] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  console.log("📊 Thống kê users theo role:");
  Object.entries(roleCount).forEach(([role, count]) => {
    console.log(`  - ${role}: ${count} users`);
  });

  // Thống kê bots theo type
  const botTypeCount = globalData.bots.reduce(
    (acc, bot) => {
      acc[bot.type] = (acc[bot.type] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  console.log("📊 Thống kê bots theo type:");
  Object.entries(botTypeCount).forEach(([type, count]) => {
    console.log(`  - ${type}: ${count} bots`);
  });

  // Thống kê scenarios theo trạng thái
  const activeScenarios = globalData.scenarios.filter((s) => s.isActive).length;
  const inactiveScenarios = globalData.scenarios.length - activeScenarios;
  console.log("📊 Thống kê scenarios:");
  console.log(`  - Active: ${activeScenarios} scenarios`);
  console.log(`  - Inactive: ${inactiveScenarios} scenarios`);

  // Thống kê scenario nodes theo type
  const nodeTypeCount = globalData.scenarioNodes.reduce(
    (acc, node) => {
      acc[node.nodeType] = (acc[node.nodeType] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  console.log("📊 Thống kê scenario nodes theo type:");
  Object.entries(nodeTypeCount).forEach(([type, count]) => {
    console.log(`  - ${type}: ${count} nodes`);
  });

  // Thống kê forms theo trạng thái
  const activeForms = globalData.forms.filter((f) => f.isActive).length;
  const inactiveForms = globalData.forms.length - activeForms;
  console.log("📊 Thống kê forms:");
  console.log(`  - Active: ${activeForms} forms`);
  console.log(`  - Inactive: ${inactiveForms} forms`);

  // Thống kê form fields theo input type
  const fieldTypeCount = globalData.formFields.reduce(
    (acc, field) => {
      acc[field.inputType] = (acc[field.inputType] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  console.log("📊 Thống kê form fields theo input type:");
  Object.entries(fieldTypeCount).forEach(([type, count]) => {
    console.log(`  - ${type}: ${count} fields`);
  });

  // Write all JSON files
  writeJsonFiles();

  console.log("✨ Hoàn thành tạo mock data!");
  console.log("📁 Files đã tạo:");
  console.log("  - permissions.json (đã có sẵn)");
  console.log("  - roles.json");
  console.log("  - users.json");
  console.log("  - bots.json");
  console.log("  - visitors.json");
  console.log("  - conversations.json");
  console.log("  - scenarios.json");
  console.log("  - scenario-nodes.json");
  console.log("  - forms.json");
  console.log("  - form-fields.json");
};

// Chạy script
if (require.main === module) {
  generateMockData();
}
