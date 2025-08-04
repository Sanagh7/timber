"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dealerResolvers = void 0;
const apollo_server_express_1 = require("apollo-server-express");
exports.dealerResolvers = {
    Query: {
        dealers: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { first, after, search, status } = args;
            const take = Math.min(first || 20, 100);
            const skip = after ? 1 : 0;
            const where = {};
            if (search) {
                where.OR = [
                    { name: { contains: search, mode: 'insensitive' } },
                    { email: { contains: search, mode: 'insensitive' } },
                    { city: { contains: search, mode: 'insensitive' } },
                ];
            }
            if (status) {
                where.status = status;
            }
            const dealers = await context.prisma.dealer.findMany({
                where,
                take,
                skip: after ? skip : 0,
                cursor: after ? { dealerId: parseInt(after) } : undefined,
                orderBy: { name: 'asc' },
                include: {
                    users: {
                        take: 5,
                        orderBy: { fullName: 'asc' },
                        include: {
                            role: true,
                        }
                    },
                    _count: {
                        select: { users: true }
                    }
                },
            });
            const totalCount = await context.prisma.dealer.count({ where });
            const hasNextPage = dealers.length === take;
            return {
                edges: dealers.map(dealer => ({
                    node: dealer,
                    cursor: dealer.dealerId.toString(),
                })),
                pageInfo: {
                    hasNextPage,
                    hasPreviousPage: !!after,
                    startCursor: dealers.length > 0 ? dealers[0].dealerId.toString() : null,
                    endCursor: dealers.length > 0 ? dealers[dealers.length - 1].dealerId.toString() : null,
                },
                totalCount,
            };
        },
        dealer: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const dealer = await context.prisma.dealer.findUnique({
                where: { dealerId: parseInt(args.id) },
                include: {
                    users: {
                        orderBy: { fullName: 'asc' },
                        include: {
                            role: true,
                        }
                    },
                    _count: {
                        select: { users: true }
                    }
                },
            });
            if (!dealer) {
                throw new apollo_server_express_1.UserInputError('Dealer not found');
            }
            return dealer;
        },
        allDealers: async (_, __, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const dealers = await context.prisma.dealer.findMany({
                orderBy: { name: 'asc' },
                include: {
                    _count: {
                        select: { users: true }
                    }
                },
            });
            return dealers;
        },
        activeDealers: async (_, __, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const dealers = await context.prisma.dealer.findMany({
                where: { status: 'ACTIVE' },
                orderBy: { name: 'asc' },
                include: {
                    _count: {
                        select: { users: true }
                    }
                },
            });
            return dealers;
        },
    },
    Mutation: {
        createDealer: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { input } = args;
            const { name, email, contact, address, city, landmark, state, pincode, country, status } = input;
            // Validate required fields
            if (!name || name.trim() === '') {
                throw new apollo_server_express_1.UserInputError('Dealer name is required');
            }
            if (!contact) {
                throw new apollo_server_express_1.UserInputError('Contact is required');
            }
            // Validate contact format
            const contactStr = contact.toString();
            if (contactStr.length !== 10 || !/^\d{10}$/.test(contactStr)) {
                throw new apollo_server_express_1.UserInputError('Contact must be a 10-digit number');
            }
            // Check if dealer name already exists
            const existingDealerByName = await context.prisma.dealer.findFirst({
                where: { name: { equals: name.trim(), mode: 'insensitive' } },
            });
            if (existingDealerByName) {
                throw new apollo_server_express_1.UserInputError('Dealer name already exists');
            }
            // Check if contact already exists
            const existingDealerByContact = await context.prisma.dealer.findFirst({
                where: { contact: BigInt(contact) },
            });
            if (existingDealerByContact) {
                throw new apollo_server_express_1.UserInputError('Contact already exists');
            }
            // Check if email already exists (if provided)
            if (email) {
                const existingDealerByEmail = await context.prisma.dealer.findFirst({
                    where: { email },
                });
                if (existingDealerByEmail) {
                    throw new apollo_server_express_1.UserInputError('Email already exists');
                }
            }
            const dealer = await context.prisma.dealer.create({
                data: {
                    name: name.trim(),
                    email: email || null,
                    contact: BigInt(contact),
                    address: address || null,
                    city: city || null,
                    landmark: landmark || null,
                    state: state || null,
                    pincode: pincode || null,
                    country: country || null,
                    status: status || 'ACTIVE',
                },
                include: {
                    _count: {
                        select: { users: true }
                    }
                },
            });
            return dealer;
        },
        updateDealer: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { id, input } = args;
            const dealerId = parseInt(id);
            // Check if dealer exists
            const existingDealer = await context.prisma.dealer.findUnique({
                where: { dealerId },
            });
            if (!existingDealer) {
                throw new apollo_server_express_1.UserInputError('Dealer not found');
            }
            const updateData = {};
            if (input.name) {
                const trimmedName = input.name.trim();
                if (trimmedName === '') {
                    throw new apollo_server_express_1.UserInputError('Dealer name cannot be empty');
                }
                // Check if new name already exists for another dealer
                const nameExists = await context.prisma.dealer.findFirst({
                    where: {
                        AND: [
                            { name: { equals: trimmedName, mode: 'insensitive' } },
                            { dealerId: { not: dealerId } },
                        ],
                    },
                });
                if (nameExists) {
                    throw new apollo_server_express_1.UserInputError('Dealer name already exists');
                }
                updateData.name = trimmedName;
            }
            if (input.email !== undefined) {
                if (input.email) {
                    // Check if email already exists for another dealer
                    const emailExists = await context.prisma.dealer.findFirst({
                        where: {
                            AND: [
                                { email: input.email },
                                { dealerId: { not: dealerId } },
                            ],
                        },
                    });
                    if (emailExists) {
                        throw new apollo_server_express_1.UserInputError('Email already exists');
                    }
                }
                updateData.email = input.email || null;
            }
            if (input.contact) {
                const contactStr = input.contact.toString();
                if (contactStr.length !== 10 || !/^\d{10}$/.test(contactStr)) {
                    throw new apollo_server_express_1.UserInputError('Contact must be a 10-digit number');
                }
                // Check if contact already exists for another dealer
                const contactExists = await context.prisma.dealer.findFirst({
                    where: {
                        AND: [
                            { contact: BigInt(input.contact) },
                            { dealerId: { not: dealerId } },
                        ],
                    },
                });
                if (contactExists) {
                    throw new apollo_server_express_1.UserInputError('Contact already exists');
                }
                updateData.contact = BigInt(input.contact);
            }
            if (input.address !== undefined)
                updateData.address = input.address || null;
            if (input.city !== undefined)
                updateData.city = input.city || null;
            if (input.landmark !== undefined)
                updateData.landmark = input.landmark || null;
            if (input.state !== undefined)
                updateData.state = input.state || null;
            if (input.pincode !== undefined)
                updateData.pincode = input.pincode || null;
            if (input.country !== undefined)
                updateData.country = input.country || null;
            if (input.status)
                updateData.status = input.status;
            const dealer = await context.prisma.dealer.update({
                where: { dealerId },
                data: updateData,
                include: {
                    users: {
                        include: { role: true }
                    },
                    _count: {
                        select: { users: true }
                    }
                },
            });
            return dealer;
        },
        deleteDealer: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const dealerId = parseInt(args.id);
            // Check if dealer exists
            const existingDealer = await context.prisma.dealer.findUnique({
                where: { dealerId },
                include: {
                    users: true,
                },
            });
            if (!existingDealer) {
                throw new apollo_server_express_1.UserInputError('Dealer not found');
            }
            // Check if dealer has associated users
            if (existingDealer.users.length > 0) {
                throw new apollo_server_express_1.UserInputError('Cannot delete dealer with associated users');
            }
            await context.prisma.dealer.delete({
                where: { dealerId },
            });
            return true;
        },
        activateDealer: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const dealerId = parseInt(args.id);
            // Check if dealer exists
            const existingDealer = await context.prisma.dealer.findUnique({
                where: { dealerId },
            });
            if (!existingDealer) {
                throw new apollo_server_express_1.UserInputError('Dealer not found');
            }
            const dealer = await context.prisma.dealer.update({
                where: { dealerId },
                data: { status: 'ACTIVE' },
                include: {
                    users: {
                        include: { role: true }
                    },
                    _count: {
                        select: { users: true }
                    }
                },
            });
            return dealer;
        },
        deactivateDealer: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const dealerId = parseInt(args.id);
            // Check if dealer exists
            const existingDealer = await context.prisma.dealer.findUnique({
                where: { dealerId },
            });
            if (!existingDealer) {
                throw new apollo_server_express_1.UserInputError('Dealer not found');
            }
            const dealer = await context.prisma.dealer.update({
                where: { dealerId },
                data: { status: 'INACTIVE' },
                include: {
                    users: {
                        include: { role: true }
                    },
                    _count: {
                        select: { users: true }
                    }
                },
            });
            return dealer;
        },
        bulkCreateDealers: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { inputs } = args;
            if (!inputs || inputs.length === 0) {
                throw new apollo_server_express_1.UserInputError('At least one dealer input is required');
            }
            // Validate all inputs
            const names = [];
            const contacts = [];
            const emails = [];
            for (const input of inputs) {
                if (!input.name || input.name.trim() === '') {
                    throw new apollo_server_express_1.UserInputError('All dealer names are required');
                }
                if (!input.contact) {
                    throw new apollo_server_express_1.UserInputError('All dealer contacts are required');
                }
                const contactStr = input.contact.toString();
                if (contactStr.length !== 10 || !/^\d{10}$/.test(contactStr)) {
                    throw new apollo_server_express_1.UserInputError('All contacts must be 10-digit numbers');
                }
                names.push(input.name.trim());
                contacts.push(BigInt(input.contact));
                if (input.email)
                    emails.push(input.email);
            }
            // Check for duplicate names in input
            const duplicateNames = names.filter((name, index) => names.findIndex((n) => n.toLowerCase() === name.toLowerCase()) !== index);
            if (duplicateNames.length > 0) {
                const uniqueDuplicates = [...new Set(duplicateNames)];
                throw new apollo_server_express_1.UserInputError(`Duplicate names in input: ${uniqueDuplicates.join(', ')}`);
            }
            // Check for duplicate contacts in input
            const duplicateContacts = contacts.filter((contact, index) => contacts.indexOf(contact) !== index);
            if (duplicateContacts.length > 0) {
                const uniqueDuplicates = [...new Set(duplicateContacts.map(c => c.toString()))];
                throw new apollo_server_express_1.UserInputError(`Duplicate contacts in input: ${uniqueDuplicates.join(', ')}`);
            }
            // Check if any names already exist
            const existingDealersByName = await context.prisma.dealer.findMany({
                where: {
                    name: {
                        in: names,
                        mode: 'insensitive'
                    }
                }
            });
            if (existingDealersByName.length > 0) {
                const existingNames = existingDealersByName.map((d) => d.name);
                throw new apollo_server_express_1.UserInputError(`Dealer names already exist: ${existingNames.join(', ')}`);
            }
            // Check if any contacts already exist
            const existingDealersByContact = await context.prisma.dealer.findMany({
                where: { contact: { in: contacts } }
            });
            if (existingDealersByContact.length > 0) {
                const existingContacts = existingDealersByContact.map((d) => d.contact.toString());
                throw new apollo_server_express_1.UserInputError(`Contacts already exist: ${existingContacts.join(', ')}`);
            }
            // Check if any emails already exist
            if (emails.length > 0) {
                const existingDealersByEmail = await context.prisma.dealer.findMany({
                    where: { email: { in: emails } }
                });
                if (existingDealersByEmail.length > 0) {
                    const existingEmails = existingDealersByEmail.map((d) => d.email);
                    throw new apollo_server_express_1.UserInputError(`Emails already exist: ${existingEmails.join(', ')}`);
                }
            }
            // Create all dealers
            const dealers = await Promise.all(inputs.map((input) => context.prisma.dealer.create({
                data: {
                    name: input.name.trim(),
                    email: input.email || null,
                    contact: BigInt(input.contact),
                    address: input.address || null,
                    city: input.city || null,
                    landmark: input.landmark || null,
                    state: input.state || null,
                    pincode: input.pincode || null,
                    country: input.country || null,
                    status: input.status || 'ACTIVE',
                },
                include: {
                    _count: {
                        select: { users: true }
                    }
                },
            })));
            return dealers;
        },
    },
};
//# sourceMappingURL=dealers.js.map