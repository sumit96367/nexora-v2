
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 6.6.0
 * Query Engine version: f676762280b54cd07c770017ed3711ddde35f37a
 */
Prisma.prismaVersion = {
  client: "6.6.0",
  engine: "f676762280b54cd07c770017ed3711ddde35f37a"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}



/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.UserScalarFieldEnum = {
  id: 'id',
  clerkUserId: 'clerkUserId',
  email: 'email',
  name: 'name',
  imageUrl: 'imageUrl',
  credits: 'credits',
  industry: 'industry',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  bio: 'bio',
  experience: 'experience',
  skills: 'skills',
  mentorStatus: 'mentorStatus',
  mentorStatusReason: 'mentorStatusReason',
  mentorStatusUpdatedAt: 'mentorStatusUpdatedAt'
};

exports.Prisma.UserCreditsScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  dailyCredits: 'dailyCredits',
  bonusCredits: 'bonusCredits',
  paidCredits: 'paidCredits',
  lastDailyReset: 'lastDailyReset',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.CreditTransactionScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  amount: 'amount',
  type: 'type',
  description: 'description',
  featureUsed: 'featureUsed',
  createdAt: 'createdAt'
};

exports.Prisma.InterviewIQInterviewScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  role: 'role',
  experience: 'experience',
  mode: 'mode',
  resumeText: 'resumeText',
  questions: 'questions',
  finalScore: 'finalScore',
  status: 'status',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.InterviewIQPaymentScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  planId: 'planId',
  amount: 'amount',
  credits: 'credits',
  razorpayOrderId: 'razorpayOrderId',
  razorpayPaymentId: 'razorpayPaymentId',
  status: 'status',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.AssessmentScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  quizScore: 'quizScore',
  questions: 'questions',
  category: 'category',
  improvementTip: 'improvementTip',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.ResumeScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  content: 'content',
  atsScore: 'atsScore',
  feedback: 'feedback',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.CoverLetterScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  content: 'content',
  jobDescription: 'jobDescription',
  companyName: 'companyName',
  jobTitle: 'jobTitle',
  status: 'status',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.IndustryInsightScalarFieldEnum = {
  id: 'id',
  industry: 'industry',
  salaryRanges: 'salaryRanges',
  growthRate: 'growthRate',
  demandLevel: 'demandLevel',
  topSkills: 'topSkills',
  marketOutlook: 'marketOutlook',
  keyTrends: 'keyTrends',
  recommendedSkills: 'recommendedSkills',
  lastUpdated: 'lastUpdated',
  nextUpdate: 'nextUpdate'
};

exports.Prisma.MentorProfileScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  status: 'status',
  headline: 'headline',
  bio: 'bio',
  yearsExperience: 'yearsExperience',
  industries: 'industries',
  skills: 'skills',
  hourlyRate: 'hourlyRate',
  currency: 'currency',
  availability: 'availability',
  ratingAverage: 'ratingAverage',
  submittedAt: 'submittedAt',
  approvedAt: 'approvedAt',
  rejectedAt: 'rejectedAt',
  rejectionReason: 'rejectionReason',
  lastEventAt: 'lastEventAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.MentorDocumentScalarFieldEnum = {
  id: 'id',
  mentorId: 'mentorId',
  type: 'type',
  url: 'url',
  status: 'status',
  description: 'description',
  verifiedBy: 'verifiedBy',
  verifiedAt: 'verifiedAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.MentorSessionScalarFieldEnum = {
  id: 'id',
  mentorId: 'mentorId',
  menteeId: 'menteeId',
  status: 'status',
  scheduledAt: 'scheduledAt',
  durationMinutes: 'durationMinutes',
  price: 'price',
  currency: 'currency',
  notes: 'notes',
  meetingUrl: 'meetingUrl',
  cancelledAt: 'cancelledAt',
  cancellationReason: 'cancellationReason',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.MentorConversationScalarFieldEnum = {
  id: 'id',
  mentorId: 'mentorId',
  menteeId: 'menteeId',
  lastMessageAt: 'lastMessageAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.MentorMessageScalarFieldEnum = {
  id: 'id',
  conversationId: 'conversationId',
  senderId: 'senderId',
  body: 'body',
  attachments: 'attachments',
  readAt: 'readAt',
  createdAt: 'createdAt'
};

exports.Prisma.MentorRecommendationScalarFieldEnum = {
  id: 'id',
  mentorId: 'mentorId',
  menteeId: 'menteeId',
  sessionId: 'sessionId',
  title: 'title',
  body: 'body',
  visibility: 'visibility',
  publishedAt: 'publishedAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.NotificationScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  type: 'type',
  title: 'title',
  body: 'body',
  metadata: 'metadata',
  readAt: 'readAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.RealtimeEventScalarFieldEnum = {
  id: 'id',
  type: 'type',
  payload: 'payload',
  mentorId: 'mentorId',
  createdAt: 'createdAt'
};

exports.Prisma.PrecisionWeaveScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  jobTitle: 'jobTitle',
  companyName: 'companyName',
  jobDescription: 'jobDescription',
  originalResume: 'originalResume',
  refinedResume: 'refinedResume',
  atsScoreBefore: 'atsScoreBefore',
  atsScoreAfter: 'atsScoreAfter',
  matchedKeywords: 'matchedKeywords',
  missingKeywords: 'missingKeywords',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.CareerRoadmapScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  currentRole: 'currentRole',
  targetRole: 'targetRole',
  timelineMonths: 'timelineMonths',
  skillGaps: 'skillGaps',
  roadmapSteps: 'roadmapSteps',
  overallProgress: 'overallProgress',
  completedSkills: 'completedSkills',
  radarData: 'radarData',
  weeklyFocusNow: 'weeklyFocusNow',
  successPrediction: 'successPrediction',
  lastUpdated: 'lastUpdated',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.JobApplicationScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  companyName: 'companyName',
  jobTitle: 'jobTitle',
  jobUrl: 'jobUrl',
  salary: 'salary',
  location: 'location',
  workType: 'workType',
  status: 'status',
  priority: 'priority',
  appliedDate: 'appliedDate',
  deadlineDate: 'deadlineDate',
  followUpDate: 'followUpDate',
  notes: 'notes',
  jobDescription: 'jobDescription',
  precisionWeaveId: 'precisionWeaveId',
  coverLetterId: 'coverLetterId',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.AiMentorSessionScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  title: 'title',
  messages: 'messages',
  context: 'context',
  category: 'category',
  isArchived: 'isArchived',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.NullableJsonNullValueInput = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};

exports.Prisma.JsonNullValueFilter = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull,
  AnyNull: Prisma.AnyNull
};
exports.MentorStatus = exports.$Enums.MentorStatus = {
  NONE: 'NONE',
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  SUSPENDED: 'SUSPENDED'
};

exports.CreditTransactionType = exports.$Enums.CreditTransactionType = {
  DAILY_RESET: 'DAILY_RESET',
  ONBOARDING_BONUS: 'ONBOARDING_BONUS',
  PROFILE_COMPLETE: 'PROFILE_COMPLETE',
  MOCK_INTERVIEW: 'MOCK_INTERVIEW',
  ACHIEVEMENT_BONUS: 'ACHIEVEMENT_BONUS'
};

exports.MentorDocumentStatus = exports.$Enums.MentorDocumentStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED'
};

exports.MentorSessionStatus = exports.$Enums.MentorSessionStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED'
};

exports.RecommendationVisibility = exports.$Enums.RecommendationVisibility = {
  PRIVATE: 'PRIVATE',
  DASHBOARD: 'DASHBOARD',
  PROFILE: 'PROFILE'
};

exports.NotificationType = exports.$Enums.NotificationType = {
  MENTOR_STATUS: 'MENTOR_STATUS',
  SESSION_REQUEST: 'SESSION_REQUEST',
  SESSION_STATUS: 'SESSION_STATUS',
  MESSAGE: 'MESSAGE',
  RECOMMENDATION: 'RECOMMENDATION'
};

exports.ApplicationStatus = exports.$Enums.ApplicationStatus = {
  SAVED: 'SAVED',
  APPLIED: 'APPLIED',
  PHONE_SCREEN: 'PHONE_SCREEN',
  INTERVIEW: 'INTERVIEW',
  OFFER: 'OFFER',
  REJECTED: 'REJECTED',
  WITHDRAWN: 'WITHDRAWN'
};

exports.Prisma.ModelName = {
  User: 'User',
  UserCredits: 'UserCredits',
  CreditTransaction: 'CreditTransaction',
  InterviewIQInterview: 'InterviewIQInterview',
  InterviewIQPayment: 'InterviewIQPayment',
  Assessment: 'Assessment',
  Resume: 'Resume',
  CoverLetter: 'CoverLetter',
  IndustryInsight: 'IndustryInsight',
  MentorProfile: 'MentorProfile',
  MentorDocument: 'MentorDocument',
  MentorSession: 'MentorSession',
  MentorConversation: 'MentorConversation',
  MentorMessage: 'MentorMessage',
  MentorRecommendation: 'MentorRecommendation',
  Notification: 'Notification',
  RealtimeEvent: 'RealtimeEvent',
  PrecisionWeave: 'PrecisionWeave',
  CareerRoadmap: 'CareerRoadmap',
  JobApplication: 'JobApplication',
  AiMentorSession: 'AiMentorSession'
};

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }

        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
