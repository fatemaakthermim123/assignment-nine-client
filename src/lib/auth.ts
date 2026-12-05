

import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { admin, jwt } from "better-auth/plugins";

const uri = process.env.BETTER_AUTH_DB_URL;

if (!uri) {
  throw new Error("Missing BETTER_AUTH_DB_URL environment variable");
}

const globalForMongo = globalThis as typeof globalThis & {
  _betterAuthMongoClient?: MongoClient;
  _betterAuthMongoClientPromise?: Promise<MongoClient>;
};

function getMongoClient(): MongoClient {
  if (!globalForMongo._betterAuthMongoClient) {
    globalForMongo._betterAuthMongoClient = new MongoClient(uri!, {
      // Vercel serverless-এর জন্য timeout একটু সহনশীল রাখা ভালো
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
    });
  }
  return globalForMongo._betterAuthMongoClient;
}

const client = getMongoClient();

// ব্যাকগ্রাউন্ডে কানেকশন নিশ্চিত করা (serverless-এ বারবার নতুন ক্লায়েন্ট বানানো আটকাবে)
if (!globalForMongo._betterAuthMongoClientPromise) {
  globalForMongo._betterAuthMongoClientPromise = client.connect().catch((err) => {
    globalForMongo._betterAuthMongoClientPromise = undefined;
    throw err;
  });
}

const db = client.db("wedplan");

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,

  trustedOrigins: [
    "http://localhost:3000",
    "https://wedplan-five.vercel.app",
  ],

  database: mongodbAdapter(db),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  user: {
    additionalFields: {
      accountType: {
        type: "string",
        required: false,
        input: true,
      },
      businessName: {
        type: "string",
        required: false,
        input: true,
      },
    },
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const { accountType, businessName, ...rest } = user as typeof user & {
            accountType?: string;
            businessName?: string;
          };

          const isVendor = accountType === "vendor";
          const trimmedBusinessName = businessName?.trim();

          return {
            data: {
              ...rest,
              role: isVendor ? "vendor" : "customer",
              ...(isVendor && trimmedBusinessName
                ? { businessName: trimmedBusinessName }
                : {}),
            },
          };
        },
      },
    },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  plugins: [
    admin({ defaultRole: "customer" }),
    jwt(),
  ],

  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google"],
    },
  },
});





// import { betterAuth } from "better-auth";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "@better-auth/mongo-adapter";
// import { admin, jwt } from "better-auth/plugins"

// const client = new MongoClient(process.env.BETTER_AUTH_DB_URL as string);
// const db = client.db("wedplan");

// export const auth = betterAuth({
//   baseURL: process.env.BETTER_AUTH_URL,

//   trustedOrigins: [
//     "http://localhost:3000",
//     "https://wedplan-five.vercel.app",
//   ],

//     database: mongodbAdapter(db),

//   emailAndPassword: {
//     enabled: true,
//     minPasswordLength: 6,
//   },

//   user: {
//     additionalFields: {
//       // সাইন-আপ ফর্ম থেকে আসে, সরাসরি role হিসেবে সেভ হয় না
//       accountType: {
//         type: "string",
//         required: false,
//         input: true,
//       },
//       businessName: {
//         type: "string",
//         required: false,
//         input: true,
//       },
//     },
//   },

//   databaseHooks: {
//     user: {
//       create: {
//         before: async (user) => {
//           const { accountType, businessName, ...rest } = user as typeof user & {
//             accountType?: string
//             businessName?: string
//           }

//           // শুধু vendor হলে vendor, বাকি সব (Google সহ) customer, তাই কেউ admin হতে পারবে না
//           const isVendor = accountType === "vendor"
//           const trimmedBusinessName = businessName?.trim()

//           return {
//             data: {
//               ...rest,
//               role: isVendor ? "vendor" : "customer",
//               ...(isVendor && trimmedBusinessName
//                 ? { businessName: trimmedBusinessName }
//                 : {}),
//             },
//           }
//         },
//       },
//     },
//   },

//   socialProviders: {
//     google: {
//       clientId: process.env.GOOGLE_CLIENT_ID as string,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
//     },
//   },

//   plugins: [
//     admin({ defaultRole: "customer" }),
//     jwt(),
//   ],

//   account: {
//     accountLinking: {
//       enabled: true,
//       trustedProviders: ["google"],
//     },
//   },
// });





