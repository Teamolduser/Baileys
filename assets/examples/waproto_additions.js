// WAProto additions synced from elaina-baileys (21-oct, 1.4.9) + the default WhatsApp Web version.
//
// Nothing here talks to WhatsApp: it only encodes and decodes protobuf messages locally,
// so it is a quick way to check that the new fields round-trip after `yarn build`.
//
// Run: node assets/examples/waproto_additions.js
import { DEFAULT_CONNECTION_CONFIG, proto } from '@teamolduser/khichdi'

console.log('Default WhatsApp Web version:', DEFAULT_CONNECTION_CONFIG.version.join('.')) // 2.3000.1054623785

const roundTrip = (type, value) => type.decode(type.encode(type.fromObject(value)).finish())

// New top-level types.
console.log(roundTrip(proto.EventInviteAdditionalMetadata, { isUpdated: true }))
console.log(roundTrip(proto.RecoverableHistoryConversation, { historyChatId: '123@s.whatsapp.net', accountLid: '456@lid' }))

// New fields on existing messages.
console.log(roundTrip(proto.Conversation, { id: '123@s.whatsapp.net', acp2HistoryWithheld: true }))
console.log(
	roundTrip(proto.HistorySync, {
		syncType: 0,
		omittedConversationsProvided: true,
		omittedConversations: [{ historyChatId: '123@s.whatsapp.net' }]
	})
)
console.log(
	roundTrip(proto.MsgOpaqueData, {
		musicData: { songId: 'song-1', title: 'Title', author: 'Author', style: 1, isExplicit: false }
	})
)
console.log(
	roundTrip(proto.SyncActionValue, {
		sharedDeviceSecretAction: { secret: Buffer.from('secret'), ttlMs: 60000 },
		communityNestingStateAction: { nestingState: 1 }
	})
)
console.log(roundTrip(proto.DeviceCapabilities, { hostWriteMutationSupport: { mutationNames: ['a', 'b'] } }))

// Message.requestLocationMessage / requestLocationUpdateMessage use empty placeholder types:
// they encode/decode, and any real contents are kept as unknown fields.
console.log(roundTrip(proto.Message, { requestLocationMessage: {}, requestLocationUpdateMessage: {} }))

// BotUserSelectionMode now uses the latest names.
console.log(proto.BotModeSelectionMetadata.BotUserSelectionMode) // { '0': 'DEFAULT_MODE', '1': 'THINK_HARD_MODE', ... }

// elaina-baileys 1.4.9 additions: six new messages and the fields that carry them.
// Top-level: GroupRootKey, GroupRootKeyRequest, MembershipFormKeyFingerprintVerification.
// Nested: ClientPayload.IntegrationAttestation, DeviceCapabilities.PhoneNumberSharing, StatusAttribution.StatusTemplate.
console.log(roundTrip(proto.GroupRootKey, { keyId: 'key-1', rootKey: Buffer.from('root-key'), isCurrent: true }))
console.log(roundTrip(proto.GroupRootKeyRequest, { keyId: 'key-1' }))
console.log(
	roundTrip(proto.MembershipFormKeyFingerprintVerification, {
		requestId: 'req-1',
		keyId: 'key-1',
		keyFingerprint: Buffer.from('fingerprint')
	})
)
console.log(roundTrip(proto.ClientPayload.IntegrationAttestation, { staticUnbound: 'static', onlineSigned: 'signed' }))
console.log(roundTrip(proto.DeviceCapabilities.PhoneNumberSharing, { phoneSharingSupported: true }))
console.log(
	roundTrip(proto.StatusAttribution.StatusTemplate, { templateId: 'tpl-1', templateName: 'Template', thumbnailUrl: 'https://example.com/t.jpg' })
)

// The same messages through the fields that reference them.
console.log(roundTrip(proto.ClientPayload, { integrationAttestation: { staticUnbound: 'static' } }))
console.log(roundTrip(proto.DeviceCapabilities, { phoneNumberSharing: { phoneSharingSupported: true } }))
console.log(roundTrip(proto.StatusAttribution, { type: 0, statusTemplate: { templateId: 'tpl-1' } }))
console.log(
	roundTrip(proto.Conversation, { id: '123@g.us', groupRootKeys: [{ keyId: 'key-1', rootKey: Buffer.from('k'), isCurrent: true }] })
)
console.log(
	roundTrip(proto.Message.ProtocolMessage, {
		groupRootKeyRequest: { keyId: 'key-1' },
		membershipFormKeyFingerprintVerification: { requestId: 'req-1', keyId: 'key-1' }
	})
)

// itsliaaa/baileys 0.5.6 proto sync (WhatsApp Web 2.3000.1054623785): new messages, enums and fields.
// New top-level messages: GroupMembershipForm (+ Question / QuestionAnswer / Submission / MemberTagAnswer), MediaEntry, QP,
// RoutingInfo, GroupHistory, SyncdPlainTextRecord, SyncdSnapshotRecovery, CombinedFingerprint, AccountLinkingOpaqueData ...
console.log(roundTrip(proto.GroupMembershipFormQuestion, { text: 'Why do you want to join?' }))
console.log(roundTrip(proto.GroupMembershipFormSubmission, { schemaVersion: 1 }))
console.log(roundTrip(proto.MediaEntry, { mediaKey: Buffer.from('key'), directPath: '/v/t62/example' }))
console.log(roundTrip(proto.RoutingInfo, { regionId: [3], clusterId: [7] }))
console.log(roundTrip(proto.Message.PaymentDetailsMessage, {}))
console.log(roundTrip(proto.PollAdditionalMetadata.PollOptionReplayBase, {}))
console.log(roundTrip(proto.Message, { pollResultSnapshotMessageV3: { name: 'Poll result' } }))

