"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeDefs = void 0;
const apollo_server_express_1 = require("apollo-server-express");
exports.typeDefs = (0, apollo_server_express_1.gql) `
  scalar DateTime
  scalar BigInt

  enum Status {
    ACTIVE
    INACTIVE
  }

  enum Gender {
    MALE
    FEMALE
  }

  enum LeadType {
    RAW
    BEFORE_VISIT
    COMPLETED
    AFTER_VISIT
  }

  enum FollowupType {
    OVERDUE
    PENDING
    COMPLETED
  }

  enum FollowupStatus {
    PENDING
    IN_PROGRESS
    COMPLETED
    CANCELLED
  }

  type Dealer {
    dealerId: Int!
    name: String!
    email: String
    contact: BigInt!
    address: String
    city: String
    landmark: String
    state: String
    pincode: String
    country: String
    status: Status!
    createdAt: DateTime!
    updatedAt: DateTime!
    users: [User!]!
  }

  type Role {
    roleId: Int!
    roleName: String!
    createdAt: DateTime!
    updatedAt: DateTime!
    users: [User!]!
  }

  type User {
    userId: Int!
    fullName: String!
    email: String
    contact: BigInt!
    roleId: Int!
    dealerId: Int
    image: String
    gender: Gender!
    country: String
    status: Status!
    dateJoined: DateTime
    createdAt: DateTime!
    updatedAt: DateTime!
    role: Role!
    dealer: Dealer
    assignedLeads: [Lead!]!
    createdLeads: [Lead!]!
    followups: [Followup!]!
    leadLogs: [LeadLog!]!
  }

  type Division {
    divisionId: Int!
    name: String!
    createdAt: DateTime!
    updatedAt: DateTime!
    subdivisions: [SubDivision!]!
    leads: [Lead!]!
  }

  type SubDivision {
    subdivisionId: Int!
    name: String!
    divisionId: Int
    createdAt: DateTime!
    updatedAt: DateTime!
    division: Division
    leads: [Lead!]!
  }

  type Branch {
    branchId: Int!
    name: String!
    createdAt: DateTime!
    updatedAt: DateTime!
    leads: [Lead!]!
  }

  type Lead {
    leadId: Int!
    name: String!
    contact: BigInt
    address: String
    email: String
    gender: Gender
    city: String
    landmark: String
    leadType: LeadType
    source: String
    category: String
    panVat: String
    companyName: String
    branchId: Int
    subbranch: String
    tentativeVisitDate: DateTime
    tentativePurchaseDate: DateTime
    divisionId: Int
    subdivisionId: Int
    assignToId: Int
    createdById: Int
    isCustomer: Boolean!
    createdAt: DateTime!
    updatedAt: DateTime!
    branch: Branch
    division: Division
    subdivision: SubDivision
    assignTo: User
    createdBy: User
    followups: [Followup!]!
    leadLogs: [LeadLog!]!
    assignToUserRecords: [AssignToUser!]!
  }

  type AssignToUser {
    assignToUserId: Int!
    leadId: Int
    userId: Int
    createdAt: DateTime!
    updatedAt: DateTime!
    lead: Lead
    user: User
  }

  type Followup {
    followupId: Int!
    leadId: Int
    userId: Int
    followupDate: DateTime
    followupType: FollowupType
    status: FollowupStatus
    followupRemarks: String
    notes: String
    completedAt: DateTime
    entryDate: DateTime!
    updatedAt: DateTime!
    lead: Lead
    user: User
    leadLogs: [LeadLog!]!
  }

  type LeadLog {
    leadlogId: Int!
    leadId: Int
    userId: Int
    remarks: String
    followupId: Int
    entryDate: DateTime!
    lead: Lead
    user: User
    followup: Followup
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type LeadsConnection {
    leads: [Lead!]!
    totalCount: Int!
    hasNextPage: Boolean!
    hasPreviousPage: Boolean!
  }

  type FollowupsConnection {
    followups: [Followup!]!
    totalCount: Int!
    hasNextPage: Boolean!
    hasPreviousPage: Boolean!
  }

  # Input Types
  input CreateUserInput {
    fullName: String!
    email: String
    contact: BigInt!
    password: String!
    roleId: Int!
    dealerId: Int
    gender: Gender!
    country: String
  }

  input UpdateUserInput {
    fullName: String
    email: String
    contact: BigInt
    roleId: Int
    dealerId: Int
    gender: Gender
    country: String
    status: Status
  }

  input CreateLeadInput {
    name: String!
    contact: BigInt
    address: String
    email: String
    gender: Gender
    city: String
    landmark: String
    leadType: LeadType
    source: String
    category: String
    panVat: String
    companyName: String
    branchId: Int
    subbranch: String
    tentativeVisitDate: DateTime
    tentativePurchaseDate: DateTime
    divisionId: Int
    subdivisionId: Int
    assignToId: Int
    isCustomer: Boolean
    remarks: String
  }

  input UpdateLeadInput {
    name: String
    contact: BigInt
    address: String
    email: String
    gender: Gender
    city: String
    landmark: String
    leadType: LeadType
    source: String
    category: String
    panVat: String
    companyName: String
    branchId: Int
    subbranch: String
    tentativeVisitDate: DateTime
    tentativePurchaseDate: DateTime
    divisionId: Int
    subdivisionId: Int
    assignToId: Int
    isCustomer: Boolean
  }

  input CreateFollowupInput {
    leadId: Int!
    followupDate: DateTime
    followupType: FollowupType
    status: FollowupStatus
    followupRemarks: String
    notes: String
  }

  input UpdateFollowupInput {
    followupDate: DateTime
    followupType: FollowupType
    status: FollowupStatus
    followupRemarks: String
    notes: String
    completedAt: DateTime
  }

  input CreateDivisionInput {
    name: String!
  }

  input UpdateDivisionInput {
    name: String!
  }

  input CreateSubDivisionInput {
    name: String!
    divisionId: Int
  }

  input UpdateSubDivisionInput {
    name: String
    divisionId: Int
  }

  input CreateBranchInput {
    name: String!
  }

  input UpdateBranchInput {
    name: String!
  }

  input CreateRoleInput {
    roleName: String!
  }

  input UpdateRoleInput {
    roleName: String!
  }

  input CreateDealerInput {
    name: String!
    email: String
    contact: BigInt!
    address: String
    city: String
    landmark: String
    state: String
    pincode: String
    country: String
    status: Status
  }

  input UpdateDealerInput {
    name: String
    email: String
    contact: BigInt
    address: String
    city: String
    landmark: String
    state: String
    pincode: String
    country: String
    status: Status
  }

  input LeadsFilterInput {
    name: String
    contact: String
    city: String
    leadType: LeadType
    source: String
    divisionId: Int
    subdivisionId: Int
    assignToId: Int
    isCustomer: Boolean
    createdAt: DateTime
  }

  input FollowupsFilterInput {
    leadId: Int
    userId: Int
    followupType: FollowupType
    status: FollowupStatus
    followupDate: DateTime
  }

  type Query {
    # Auth
    me: User

    # Users
    users(skip: Int, take: Int): [User!]!
    user(userId: Int!): User
    allUsers: [User!]!
    usersByRole(roleId: Int!): [User!]!

    # Leads
    leads(skip: Int, take: Int, filter: LeadsFilterInput): LeadsConnection!
    lead(leadId: Int!): Lead
    leadsByUser(userId: Int, skip: Int, take: Int): LeadsConnection!
    customers(skip: Int, take: Int, filter: LeadsFilterInput): LeadsConnection!
    customerLeads(skip: Int, take: Int): LeadsConnection!
    rawLeads(skip: Int, take: Int): LeadsConnection!
    completedLeads(skip: Int, take: Int): LeadsConnection!
    beforeVisitLeads(skip: Int, take: Int): LeadsConnection!
    afterVisitLeads(skip: Int, take: Int): LeadsConnection!

    # Followups
    followups(skip: Int, take: Int, filter: FollowupsFilterInput): FollowupsConnection!
    followup(followupId: Int!): Followup
    followupsByLead(leadId: Int!): [Followup!]!
    overdueFollowups(skip: Int, take: Int): FollowupsConnection!
    pendingFollowups(skip: Int, take: Int): FollowupsConnection!
    completedFollowups(skip: Int, take: Int): FollowupsConnection!

    # Lead Logs
    leadLogs(skip: Int, take: Int): [LeadLog!]!
    leadLog(id: String!): LeadLog
    leadLogsByLead(leadId: Int!): [LeadLog!]!
    leadLogsByUser(userId: String!): [LeadLog!]!

    # Management
    divisions: [Division!]!
    division(divisionId: Int!): Division
    subdivisions: [SubDivision!]!
    subdivision(subdivisionId: Int!): SubDivision
    subdivisionsByDivision(divisionId: Int!): [SubDivision!]!
    branches: [Branch!]!
    branch(branchId: Int!): Branch
    roles: [Role!]!
    role(roleId: Int!): Role
    dealers: [Dealer!]!
    dealer(dealerId: Int!): Dealer
  }

  type Mutation {
    # Auth
    login(email: String!, password: String!): AuthPayload!
    register(input: CreateUserInput!): AuthPayload!

    # Users
    createUser(input: CreateUserInput!): User!
    updateUser(userId: Int!, input: UpdateUserInput!): User!
    deleteUser(userId: Int!): Boolean!

    # Leads
    createLead(input: CreateLeadInput!): Lead!
    updateLead(leadId: Int!, input: UpdateLeadInput!): Lead!
    deleteLead(leadId: Int!): Boolean!
    assignLead(leadId: Int!, userId: Int!): Lead!

    # Followups
    createFollowup(input: CreateFollowupInput!): Followup!
    updateFollowup(followupId: Int!, input: UpdateFollowupInput!): Followup!
    deleteFollowup(followupId: Int!): Boolean!
    rescheduleFollowup(followupId: Int!, input: UpdateFollowupInput!): Followup!

    # Lead Logs
    createLeadLog(leadId: Int!, remarks: String!, followupId: Int): LeadLog!

    # Management
    createDivision(input: CreateDivisionInput!): Division!
    updateDivision(divisionId: Int!, input: UpdateDivisionInput!): Division!
    deleteDivision(divisionId: Int!): Boolean!

    createSubDivision(input: CreateSubDivisionInput!): SubDivision!
    updateSubDivision(subdivisionId: Int!, input: UpdateSubDivisionInput!): SubDivision!
    deleteSubDivision(subdivisionId: Int!): Boolean!

    createBranch(input: CreateBranchInput!): Branch!
    updateBranch(branchId: Int!, input: UpdateBranchInput!): Branch!
    deleteBranch(branchId: Int!): Boolean!

    createRole(input: CreateRoleInput!): Role!
    updateRole(roleId: Int!, input: UpdateRoleInput!): Role!
    deleteRole(roleId: Int!): Boolean!

    createDealer(input: CreateDealerInput!): Dealer!
    updateDealer(dealerId: Int!, input: UpdateDealerInput!): Dealer!
    deleteDealer(dealerId: Int!): Boolean!
  }
`;
//# sourceMappingURL=schema.js.map