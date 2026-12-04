import { MongoClient, type Collection, type Document } from 'mongodb'

export type ApplicationDocument = Document & {
  application_id: string
  email: string
  email_verified_at: Date | null
  verification_sent_at: Date | null
  verification_token_hash: string | null
  verification_expires_at: Date | null
  account_types: string[]
  purpose: string | null
  current_step: number
}

const globalForMongo = globalThis as typeof globalThis & {
  mongoClientPromise?: Promise<MongoClient>
  applicationsCollectionPromise?: Promise<Collection<ApplicationDocument>>
}

function getMongoClientPromise() {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    throw new Error('MONGODB_URI is not configured')
  }

  if (!globalForMongo.mongoClientPromise) {
    const connection = new MongoClient(uri, { maxPoolSize: 5 }).connect()

    globalForMongo.mongoClientPromise = connection.catch((caughtError: unknown) => {
      globalForMongo.mongoClientPromise = undefined
      throw caughtError
    })
  }

  return globalForMongo.mongoClientPromise
}

export async function getApplicationsCollection() {
  const databaseName = process.env.MONGODB_DB

  if (!databaseName) {
    throw new Error('MONGODB_DB is not configured')
  }

  const client = await getMongoClientPromise()

  if (!globalForMongo.applicationsCollectionPromise) {
    const collection = client
      .db(databaseName)
      .collection<ApplicationDocument>('applications')

    globalForMongo.applicationsCollectionPromise = Promise.all([
      collection.createIndex({ application_id: 1 }, { unique: true }),
      collection.createIndex({ email: 1 }, { unique: true }),
      collection.createIndex(
        { verification_token_hash: 1 },
        {
          unique: true,
          partialFilterExpression: { verification_token_hash: { $type: 'string' } },
        },
      ),
    ])
      .then(() => collection)
      .catch((caughtError: unknown) => {
        globalForMongo.applicationsCollectionPromise = undefined
        throw caughtError
      })
  }

  return globalForMongo.applicationsCollectionPromise
}
