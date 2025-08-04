import { gql } from '@apollo/client';

// Auth Queries & Mutations
export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        userId
        fullName
        email
        contact
        roleId
        status
      }
    }
  }
`;

export const ME_QUERY = gql`
  query Me {
    me {
      userId
      fullName
      email
      contact
      roleId
      status
      role {
        roleId
        roleName
      }
    }
  }
`;

// User Queries & Mutations
export const ALL_USERS_QUERY = gql`
  query AllUsers {
    allUsers {
      userId
      fullName
      email
      contact
      roleId
      status
      createdAt
      role {
        roleId
        roleName
      }
    }
  }
`;

export const CREATE_USER_MUTATION = gql`
  mutation CreateUser($input: CreateUserInput!) {
    createUser(input: $input) {
      userId
      fullName
      email
      contact
      roleId
      status
    }
  }
`;

export const UPDATE_USER_MUTATION = gql`
  mutation UpdateUser($userId: Int!, $input: UpdateUserInput!) {
    updateUser(userId: $userId, input: $input) {
      userId
      fullName
      email
      contact
      roleId
      status
    }
  }
`;

// Lead Queries & Mutations
export const ALL_LEADS_QUERY = gql`
  query AllLeads($skip: Int, $take: Int, $filter: LeadsFilterInput) {
    leads(skip: $skip, take: $take, filter: $filter) {
      leads {
        leadId
        name
        contact
        address
        email
        gender
        city
        landmark
        leadType
        source
        category
        panVat
        companyName
        branchId
        tentativeVisitDate
        tentativePurchaseDate
        divisionId
        subdivisionId
        assignToId
        isCustomer
        createdAt
        updatedAt
        createdById
        division {
          divisionId
          name
        }
        subdivision {
          subdivisionId
          name
        }
        assignTo {
          userId
          fullName
        }
        createdBy {
          userId
          fullName
        }
      }
      totalCount
      hasNextPage
      hasPreviousPage
    }
  }
`;

export const CUSTOMER_LEADS_QUERY = gql`
  query CustomerLeads($skip: Int, $take: Int) {
    customers(skip: $skip, take: $take) {
      leads {
        leadId
        name
        contact
        email
        leadType
        isCustomer
        createdAt
      }
      totalCount
      hasNextPage
      hasPreviousPage
    }
  }
`;

export const RAW_LEADS_QUERY = gql`
  query RawLeads($skip: Int, $take: Int) {
    rawLeads(skip: $skip, take: $take) {
      edges {
        node {
          leadId
          name
          contact
          address
          email
          gender
          city
          landmark
          leadType
          source
          category
          panVat
          companyName
          branch
          tentetiveVisitDate
          tentetivePurchaseDate
          divisionId
          subdivisionId
          assignTo
          isCustomer
          remarks
          createdAt
          updatedAt
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
      }
      totalCount
    }
  }
`;

export const LEADS_BY_USER_QUERY = gql`
  query LeadsByUser($userId: Int, $skip: Int, $take: Int) {
    leadsByUser(userId: $userId, skip: $skip, take: $take) {
      leads {
        leadId
        name
        contact
        address
        email
        gender
        city
        landmark
        leadType
        source
        category
        panVat
        companyName
        branchId
        tentativeVisitDate
        tentativePurchaseDate
        divisionId
        subdivisionId
        assignToId
        isCustomer
        createdAt
        updatedAt
      }
      totalCount
      hasNextPage
      hasPreviousPage
    }
  }
`;

export const CREATE_LEAD_MUTATION = gql`
  mutation CreateLead($input: CreateLeadInput!) {
    createLead(input: $input) {
      leadId
      name
      contact
      address
      email
      gender
      city
      landmark
      leadType
      source
      category
      panVat
      companyName
      branch
      tentetiveVisitDate
      tentetivePurchaseDate
      divisionId
      subdivisionId
      assignTo
      isCustomer
      remarks
    }
  }
`;

export const UPDATE_LEAD_MUTATION = gql`
  mutation UpdateLead($leadId: Int!, $input: UpdateLeadInput!) {
    updateLead(leadId: $leadId, input: $input) {
      leadId
      name
      contact
      address
      email
      gender
      city
      landmark
      leadType
      source
      category
      panVat
      companyName
      branch
      tentetiveVisitDate
      tentetivePurchaseDate
      divisionId
      subdivisionId
      assignTo
      isCustomer
      remarks
    }
  }
`;

export const DELETE_LEAD_MUTATION = gql`
  mutation DeleteLead($leadId: Int!) {
    deleteLead(leadId: $leadId)
  }
`;

// Followup Queries & Mutations
export const ALL_FOLLOWUPS_QUERY = gql`
  query AllFollowups($skip: Int, $take: Int, $filter: FollowupsFilterInput) {
    followups(skip: $skip, take: $take, filter: $filter) {
      followups {
        followupId
        leadId
        followupDate
        followupRemarks
        followupType
        notes
        status
        entryDate
        lead {
          leadId
          name
          contact
          email
        }
      }
      totalCount
      hasNextPage
      hasPreviousPage
    }
  }
`;

export const OVERDUE_FOLLOWUPS_QUERY = gql`
  query OverdueFollowups($skip: Int, $take: Int) {
    overdueFollowups(skip: $skip, take: $take) {
      followups {
        followupId
        leadId
        followupDate
        followupRemarks
        followupType
        notes
        status
        entryDate
        lead {
          leadId
          name
          contact
          email
        }
      }
      totalCount
      hasNextPage
      hasPreviousPage
    }
  }
`;

export const CREATE_FOLLOWUP_MUTATION = gql`
  mutation CreateFollowup($input: CreateFollowupInput!) {
    createFollowup(input: $input) {
      followupId
      leadId
      followupDate
      followupRemarks
      followupType
      notes
      status
    }
  }
`;

// Division and Subdivision Queries
export const ALL_DIVISIONS_QUERY = gql`
  query AllDivisions {
    allDivisions {
      divisionId
      name
      createdAt
    }
  }
`;

export const ALL_SUBDIVISIONS_QUERY = gql`
  query AllSubdivisions {
    allSubdivisions {
      subdivisionId
      name
      divisionId
      createdAt
      division {
        divisionId
        name
      }
    }
  }
`;

// Role Queries
export const ALL_ROLES_QUERY = gql`
  query AllRoles {
    roles {
      roleId
      roleName
      createdAt
    }
  }
`;

export const CREATE_ROLE_MUTATION = gql`
  mutation CreateRole($input: CreateRoleInput!) {
    createRole(input: $input) {
      roleId
      roleName
      createdAt
    }
  }
`;

export const UPDATE_ROLE_MUTATION = gql`
  mutation UpdateRole($roleId: Int!, $input: UpdateRoleInput!) {
    updateRole(roleId: $roleId, input: $input) {
      roleId
      roleName
      createdAt
    }
  }
`;

export const DELETE_ROLE_MUTATION = gql`
  mutation DeleteRole($roleId: Int!) {
    deleteRole(roleId: $roleId)
  }
`;

// Division Mutations
export const CREATE_DIVISION_MUTATION = gql`
  mutation CreateDivision($input: CreateDivisionInput!) {
    createDivision(input: $input) {
      divisionId
      divisionName
      description
      manager
      createdAt
    }
  }
`;

export const UPDATE_DIVISION_MUTATION = gql`
  mutation UpdateDivision($divisionId: Int!, $input: UpdateDivisionInput!) {
    updateDivision(divisionId: $divisionId, input: $input) {
      divisionId
      divisionName
      description
      manager
      createdAt
    }
  }
`;

export const DELETE_DIVISION_MUTATION = gql`
  mutation DeleteDivision($divisionId: Int!) {
    deleteDivision(divisionId: $divisionId)
  }
`;

// Subdivision Mutations
export const CREATE_SUBDIVISION_MUTATION = gql`
  mutation CreateSubDivision($input: CreateSubDivisionInput!) {
    createSubDivision(input: $input) {
      subdivisionId
      subdivisionName
      divisionId
      description
      createdAt
      division {
        divisionId
        divisionName
      }
    }
  }
`;

export const UPDATE_SUBDIVISION_MUTATION = gql`
  mutation UpdateSubDivision($subdivisionId: Int!, $input: UpdateSubDivisionInput!) {
    updateSubDivision(subdivisionId: $subdivisionId, input: $input) {
      subdivisionId
      subdivisionName
      divisionId
      description
      createdAt
      division {
        divisionId
        divisionName
      }
    }
  }
`;

export const DELETE_SUBDIVISION_MUTATION = gql`
  mutation DeleteSubDivision($subdivisionId: Int!) {
    deleteSubDivision(subdivisionId: $subdivisionId)
  }
`;

// Branch Queries & Mutations
export const ALL_BRANCHES_QUERY = gql`
  query AllBranches {
    allBranches {
      branchId
      name
      createdAt
    }
  }
`;

export const CREATE_BRANCH_MUTATION = gql`
  mutation CreateBranch($input: CreateBranchInput!) {
    createBranch(input: $input) {
      branchId
      branchName
      location
      manager
      createdAt
    }
  }
`;

export const UPDATE_BRANCH_MUTATION = gql`
  mutation UpdateBranch($branchId: Int!, $input: UpdateBranchInput!) {
    updateBranch(branchId: $branchId, input: $input) {
      branchId
      branchName
      location
      manager
      createdAt
    }
  }
`;

export const DELETE_BRANCH_MUTATION = gql`
  mutation DeleteBranch($branchId: Int!) {
    deleteBranch(branchId: $branchId)
  }
`;

// Dealer Queries & Mutations
export const ALL_DEALERS_QUERY = gql`
  query AllDealers {
    dealers {
      dealerId
      dealerName
      contact
      email
      address
      status
      createdAt
    }
  }
`;

export const CREATE_DEALER_MUTATION = gql`
  mutation CreateDealer($input: CreateDealerInput!) {
    createDealer(input: $input) {
      dealerId
      dealerName
      contact
      email
      address
      status
      createdAt
    }
  }
`;

export const UPDATE_DEALER_MUTATION = gql`
  mutation UpdateDealer($dealerId: Int!, $input: UpdateDealerInput!) {
    updateDealer(dealerId: $dealerId, input: $input) {
      dealerId
      dealerName
      contact
      email
      address
      status
      createdAt
    }
  }
`;

export const DELETE_DEALER_MUTATION = gql`
  mutation DeleteDealer($dealerId: Int!) {
    deleteDealer(dealerId: $dealerId)
  }
`;

// LeadLog Queries & Mutations
export const ALL_LEADLOGS_QUERY = gql`
  query AllLeadLogs($skip: Int, $take: Int) {
    leadLogs(skip: $skip, take: $take) {
      edges {
        node {
          leadlogId
          leadId
          remarks
          entryDate
          userId
          followupId
          lead {
            leadId
            name
            contact
            email
          }
          user {
            userId
            fullName
          }
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
      }
      totalCount
    }
  }
`;

export const LEADLOGS_BY_USER_QUERY = gql`
  query LeadLogsByUser($userId: String!, $skip: Int, $take: Int) {
    leadLogsByUser(userId: $userId, skip: $skip, take: $take) {
      edges {
        node {
          leadlogId
          leadId
          remarks
          entryDate
          userId
          followupId
          lead {
            leadId
            name
            contact
            email
          }
          user {
            userId
            fullName
          }
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
      }
      totalCount
    }
  }
`;

// Pending, Overdue, Completed Followup Queries
export const PENDING_FOLLOWUPS_QUERY = gql`
  query PendingFollowups($skip: Int, $take: Int) {
    pendingFollowups(skip: $skip, take: $take) {
      followups {
        followupId
        leadId
        followupDate
        followupRemarks
        followupType
        notes
        status
        entryDate
        lead {
          leadId
          name
          contact
          email
        }
      }
      totalCount
      hasNextPage
      hasPreviousPage
    }
  }
`;

export const COMPLETED_FOLLOWUPS_QUERY = gql`
  query CompletedFollowups($skip: Int, $take: Int) {
    completedFollowups(skip: $skip, take: $take) {
      followups {
        followupId
        leadId
        followupDate
        followupRemarks
        followupType
        notes
        status
        entryDate
        lead {
          leadId
          name
          contact
          email
        }
      }
      totalCount
      hasNextPage
      hasPreviousPage
    }
  }
`;

export const USER_OVERDUE_FOLLOWUPS_QUERY = gql`
  query UserOverdueFollowups($skip: Int, $take: Int) {
    overdueFollowups(skip: $skip, take: $take) {
      followups {
        followupId
        leadId
        followupDate
        followupRemarks
        followupType
        notes
        status
        entryDate
        lead {
          leadId
          name
          contact
          email
          assignToId
        }
      }
      totalCount
      hasNextPage
      hasPreviousPage
    }
  }
`;

export const USER_PENDING_FOLLOWUPS_QUERY = gql`
  query UserPendingFollowups($skip: Int, $take: Int) {
    pendingFollowups(skip: $skip, take: $take) {
      followups {
        followupId
        leadId
        followupDate
        followupRemarks
        followupType
        notes
        status
        entryDate
        lead {
          leadId
          name
          contact
          email
          assignToId
        }
      }
      totalCount
      hasNextPage
      hasPreviousPage
    }
  }
`;

export const USER_COMPLETED_FOLLOWUPS_QUERY = gql`
  query UserCompletedFollowups($skip: Int, $take: Int) {
    completedFollowups(skip: $skip, take: $take) {
      followups {
        followupId
        leadId
        followupDate
        followupRemarks
        followupType
        notes
        status
        entryDate
        lead {
          leadId
          name
          contact
          email
          assignToId
        }
      }
      totalCount
      hasNextPage
      hasPreviousPage
    }
  }
`;
