import type { CopilotSample, TroubleshootingStep } from '../types';

function steps(items: Omit<TroubleshootingStep, 'id' | 'stepNumber'>[]): TroubleshootingStep[] {
  return items.map((item, i) => ({
    ...item,
    id: `step-${i + 1}`,
    stepNumber: i + 1,
  }));
}

export const copilotSamples: CopilotSample[] = [
  {
    id: 'sample-shared-mailbox',
    ticketId: 'TKT-1049',
    label: 'Shared mailbox not updating',
    rawTicketText: `Customer: Jordan Miles
Department: Accounting
Topic: Shared mailbox not updating
Priority: P2
Business Impact: Accounting team cannot see new vendor invoices before end-of-day processing.
Work Hindered: Yes
Details: User reports the shared mailbox stopped updating in Outlook desktop. Outlook Web shows newer emails. Restarted Outlook and laptop with no improvement.`,
    parsed: {
      requester: 'Jordan Miles',
      department: 'Accounting',
      topic: 'Shared mailbox not updating',
      affectedSystem: 'Microsoft 365 / Outlook shared mailbox',
      priority: 'P2',
      businessImpact: 'Accounting team cannot see new vendor invoices before end-of-day processing.',
      workHindered: true,
      symptoms: 'Shared mailbox stopped updating in Outlook desktop; Outlook Web shows newer emails.',
      userAlreadyTried: 'Restarted Outlook and laptop with no improvement.',
      likelyCategory: 'Email & Collaboration',
      missingInformation: 'Mailbox name, cached mode setting, automapping status, other affected users.',
      urgencyRationale: 'P2 — accounting end-of-day invoice processing blocked for shared mailbox users.',
    },
    troubleshootingSteps: steps([
      {
        action: 'Confirm whether Outlook Web shows current shared mailbox messages.',
        whyItMatters: 'Isolates desktop sync/cache issues from tenant-wide mailbox or permission problems.',
        expectedResult: 'OWA current; desktop stale — points to client sync or profile issue.',
      },
      {
        action: 'Check Outlook cached mode and mailbox sync status for the shared mailbox.',
        whyItMatters: 'Cached Exchange mode can leave shared mailboxes hours behind when sync stalls.',
        expectedResult: 'Cached mode setting documented; sync errors or stalled send/receive identified.',
      },
      {
        action: 'Verify shared mailbox permissions and automapping in Exchange admin center.',
        whyItMatters: 'Permission drift or broken automapping prevents desktop folder updates.',
        expectedResult: 'Full Access granted; automapping enabled or manual add path confirmed.',
      },
      {
        action: 'Remove and re-add shared mailbox in Outlook (File > Account Settings > Account Settings).',
        whyItMatters: 'Stale mailbox connection often clears after remove/re-add without full profile rebuild.',
        expectedResult: 'Shared mailbox reappears and begins syncing new messages.',
      },
      {
        action: 'Rebuild Outlook profile if desktop sync remains stale after re-add.',
        whyItMatters: 'Corrupt OST/profile is a common root cause when OWA is current but desktop is not.',
        expectedResult: 'New profile syncs shared mailbox; desktop matches OWA message timestamps.',
      },
      {
        action: 'Escalate if multiple users report the same shared mailbox sync issue.',
        whyItMatters: 'Multi-user impact may indicate Exchange Online service issue or mailbox corruption.',
        expectedResult: 'Tier 2/Exchange engaged with affected user count and sync evidence attached.',
      },
    ]),
    kbTemplate: {
      title: 'Shared mailbox not updating in Outlook desktop',
      appliesTo: 'Microsoft 365, Outlook desktop, shared mailboxes, Exchange Online',
      symptoms: [
        'Shared mailbox stops showing new messages in Outlook desktop',
        'Outlook Web shows newer emails for the same shared mailbox',
        'Restarting Outlook or the laptop does not restore sync',
      ],
      resolutionSteps: [
        'Confirm Outlook Web shows current shared mailbox messages.',
        'Check Outlook cached mode and mailbox sync status.',
        'Verify shared mailbox permissions and automapping.',
        'Remove and re-add shared mailbox in Outlook.',
        'Rebuild Outlook profile if desktop sync remains stale.',
      ],
      escalationTrigger:
        'Multiple users affected, OWA also stale, or profile rebuild fails to restore shared mailbox sync.',
      prevention:
        'Document shared mailbox add procedure; monitor Exchange Online service health during widespread sync reports.',
    },
    likelyResolution:
      'Confirmed Outlook Web showed current messages while desktop was stale. Verified Full Access and automapping, removed and re-added the shared mailbox, then rebuilt the Outlook profile after sync remained stuck. User confirmed desktop matched OWA and new vendor invoices appeared before end-of-day processing.',
  },
  {
    id: 'sample-outlook',
    ticketId: 'TKT-1042',
    label: "Outlook won't open",
    rawTicketText: `Customer: Sarah Kim
Department: Finance
Topic: Outlook won't open
Priority: P2
Business Impact: User cannot access finance inbox before payroll cutoff.
Work Hindered: Yes
Details: Outlook crashes immediately after launch on Windows 11. User restarted laptop twice. Teams and browser work normally. Issue began after Microsoft 365 update this morning.`,
    parsed: {
      requester: 'Sarah Kim',
      department: 'Finance',
      topic: "Outlook won't open",
      affectedSystem: 'Microsoft 365 / Outlook on Windows 11',
      priority: 'P2',
      businessImpact: 'User cannot access finance inbox before payroll cutoff.',
      workHindered: true,
      symptoms: 'Outlook crashes immediately after launch on Windows 11.',
      userAlreadyTried: 'Restarted laptop twice. Teams and browser work normally.',
      likelyCategory: 'Email & Collaboration',
      missingInformation: 'Event Viewer crash details, add-in list, Outlook version/build.',
      urgencyRationale: 'Finance payroll cutoff — medium-high urgency with business impact.',
    },
    troubleshootingSteps: steps([
      {
        action: 'Launch Outlook in safe mode (`outlook.exe /safe`).',
        whyItMatters: 'Isolates add-in or profile corruption from the default startup path.',
        expectedResult: 'Outlook opens without crashing, or crash persists indicating profile/credential issue.',
      },
      {
        action: 'Clear cached Microsoft credentials in Windows Credential Manager.',
        whyItMatters: 'Stale Office tokens often cause immediate crash loops after M365 updates.',
        expectedResult: 'User prompted for fresh sign-in; Outlook may launch successfully.',
      },
      {
        action: 'Check Office account sign-in status under File > Office Account.',
        whyItMatters: 'Confirms licensing and modern auth state before profile rebuild.',
        expectedResult: 'Account shows signed in and licensed; or sign-in error identified.',
      },
      {
        action: 'Rebuild Outlook profile via Control Panel > Mail > Show Profiles.',
        whyItMatters: 'Corrupted OST/profile is the most common root cause after updates.',
        expectedResult: 'New profile launches Outlook and mailbox sync resumes.',
      },
      {
        action: 'Check Microsoft 365 service health and recent Office update history.',
        whyItMatters: 'Rules out tenant-wide outage or bad patch before closing ticket.',
        expectedResult: 'No active service incident; update correlates with issue timing.',
      },
      {
        action: 'Escalate if profile rebuild fails or Event Viewer shows repeated Office crashes.',
        whyItMatters: 'May indicate mailbox corruption, eDiscovery hold, or deeper OS issue.',
        expectedResult: 'Tier 2 engaged with crash logs and profile rebuild attempt documented.',
      },
    ]),
    kbTemplate: {
      title: 'Outlook crashes immediately after launch on Windows 11',
      appliesTo: 'Windows 11, Microsoft 365, Outlook desktop client',
      symptoms: [
        'Outlook crashes on launch',
        'Other Microsoft 365 apps may work normally',
        'Issue may occur after Office update or profile corruption',
      ],
      resolutionSteps: [
        'Launch Outlook in safe mode.',
        'Disable suspicious add-ins.',
        'Clear cached credentials.',
        'Rebuild Outlook profile.',
        'Confirm mailbox sync.',
      ],
      escalationTrigger:
        'Escalate if Outlook still crashes after profile rebuild, if event logs show repeated Office application faults, or if multiple users report the same issue.',
      prevention:
        'Keep Office updated, document known add-in conflicts, and validate Microsoft 365 service health during widespread issues.',
    },
    likelyResolution:
      'Resolved by launching Outlook in safe mode, identifying add-in/profile instability, clearing cached Microsoft credentials, and rebuilding the Outlook profile. User confirmed Outlook launched successfully and mailbox sync resumed.',
  },
  {
    id: 'sample-vpn',
    ticketId: 'TKT-1043',
    label: 'VPN connection failed',
    rawTicketText: `Customer: Marcus Lee
Department: Operations
Topic: VPN connection failed
Priority: P1
Business Impact: User cannot connect to VPN before remote shift.
Work Hindered: Yes
Details: GlobalProtect client stuck on "Connecting" after travel. User on home Wi-Fi. Previously worked yesterday. No error code captured yet.`,
    parsed: {
      requester: 'Marcus Lee',
      department: 'Operations',
      topic: 'VPN connection failed',
      affectedSystem: 'GlobalProtect VPN',
      priority: 'P1',
      businessImpact: 'User cannot connect to VPN before remote shift.',
      workHindered: true,
      symptoms: 'GlobalProtect client stuck on "Connecting" after travel.',
      userAlreadyTried: 'Retried connection on home Wi-Fi. No error code captured.',
      likelyCategory: 'Network Access',
      missingInformation: 'Exact error code, client version, portal reachability test.',
      urgencyRationale: 'P1 — user blocked from remote work shift start.',
    },
    troubleshootingSteps: steps([
      {
        action: 'Collect exact GlobalProtect error code, client version, and network type.',
        whyItMatters: 'Multiple root causes (cert, portal, auth) require specific error data.',
        expectedResult: 'Error code documented (e.g., -502, portal unreachable).',
      },
      {
        action: 'Verify VPN portal reachability and certificate validity.',
        whyItMatters: 'Expired certs or portal DNS issues are common after travel/network change.',
        expectedResult: 'Portal responds; cert valid or expiry identified.',
      },
      {
        action: 'Clear GlobalProtect cache and restart the VPN client service.',
        whyItMatters: 'Stale sessions after network changes can block tunnel establishment.',
        expectedResult: 'Client reconnects or presents a new actionable error.',
      },
      {
        action: 'Confirm user is in VPN-Users AD group and reset portal-side session.',
        whyItMatters: 'Group drift or hung sessions block authentication after successful login.',
        expectedResult: 'User authenticates and tunnel establishes.',
      },
      {
        action: 'Reinstall GlobalProtect client if version drift detected via MDM baseline.',
        whyItMatters: 'Outdated clients fail silently against updated portal policies.',
        expectedResult: 'Updated client connects from known-good network.',
      },
      {
        action: 'Escalate to network team if cert renewal or firewall policy change required.',
        whyItMatters: 'Infrastructure changes exceed L1 scope and may affect multiple users.',
        expectedResult: 'Tier 2/network engaged with error logs and user impact noted.',
      },
    ]),
    kbTemplate: {
      title: 'GlobalProtect VPN connection failure after travel or network change',
      appliesTo: 'GlobalProtect VPN, Windows/macOS endpoints, remote workforce',
      symptoms: [
        'Client stuck on Connecting or fails with SSL/portal error',
        'Previously working connection fails after travel',
        'Authentication succeeds but tunnel does not establish',
      ],
      resolutionSteps: [
        'Collect error code, client version, and network type.',
        'Verify portal reachability and certificate validity.',
        'Clear GlobalProtect cache and restart client.',
        'Reset user VPN session on firewall portal.',
        'Re-test from known-good network.',
      ],
      escalationTrigger:
        'Firewall policy change required, certificate renewal needed, or multi-user outage detected.',
      prevention: 'Push GP client updates via MDM; monitor cert expiry 30 days ahead.',
    },
    likelyResolution:
      'Collected error code -502, cleared GlobalProtect cache, reset portal-side session, and confirmed user VPN group membership. User connected successfully from home network.',
  },
  {
    id: 'sample-lockout',
    ticketId: 'TKT-1044',
    label: 'Account locked',
    rawTicketText: `Customer: Priya Shah
Department: HR
Topic: Account locked
Priority: P1
Business Impact: HR user locked out before payroll review.
Work Hindered: Yes
Details: User locked out after multiple failed login attempts. Changed password on web yesterday; mobile mail may still use old password.`,
    parsed: {
      requester: 'Priya Shah',
      department: 'HR',
      topic: 'Account locked',
      affectedSystem: 'Active Directory',
      priority: 'P1',
      businessImpact: 'HR user locked out before payroll review.',
      workHindered: true,
      symptoms: 'Account locked after multiple failed login attempts.',
      userAlreadyTried: 'Retried password several times. Changed password on web yesterday.',
      likelyCategory: 'Identity & Access',
      missingInformation: 'Lockout source workstation/device, Event 4740 details.',
      urgencyRationale: 'P1 HR payroll deadline — high urgency identity issue.',
    },
    troubleshootingSteps: steps([
      {
        action: 'Identify lockout source via Event ID 4740 on domain controller.',
        whyItMatters: 'Pinpoints offending device/service before unlock to prevent immediate re-lock.',
        expectedResult: 'Lockout source workstation or mobile client identified.',
      },
      {
        action: 'Unlock account in AD Users & Computers.',
        whyItMatters: 'Restores access once bad password attempts are understood.',
        expectedResult: 'Account status shows unlocked; badPwdCount reset.',
      },
      {
        action: 'Clear cached credentials on the offending device.',
        whyItMatters: 'Stale saved passwords cause immediate re-lockout after unlock.',
        expectedResult: 'Device no longer submits old password automatically.',
      },
      {
        action: 'Force Azure AD Connect password sync if hybrid environment.',
        whyItMatters: 'Web password change may not propagate to on-prem or mobile clients.',
        expectedResult: 'Password hash synced; user can authenticate successfully.',
      },
      {
        action: 'Verify successful login and MFA if applicable.',
        whyItMatters: 'Confirms full access restored before closing ticket.',
        expectedResult: 'User signs in without lockout recurrence.',
      },
      {
        action: 'Escalate if repeated lockouts within 24 hours suggest compromise.',
        whyItMatters: 'Security incident response may be required for HR privileged accounts.',
        expectedResult: 'Security team engaged with lockout timeline and source logs.',
      },
    ]),
    kbTemplate: {
      title: 'Active Directory account lockout recovery',
      appliesTo: 'Active Directory, hybrid Azure AD, Windows/macOS/mobile clients',
      symptoms: [
        'User receives account locked messages',
        'Lockout after password change on one device but not others',
        'Repeated failures from single workstation or mobile client',
      ],
      resolutionSteps: [
        'Identify lockout source via Event ID 4740.',
        'Unlock account and reset bad password counter.',
        'Clear cached credentials on offending device.',
        'Verify successful login and MFA.',
        'Educate user on password manager vs browser autofill conflicts.',
      ],
      escalationTrigger:
        'Repeated lockouts within 24 hours suggesting compromised credentials or misconfigured service account.',
      prevention:
        'Enable lockout source alerting; recommend password manager adoption for HR/finance roles.',
    },
    likelyResolution:
      'Identified mobile mail client as lockout source via Event 4740, unlocked AD account, cleared cached credentials on phone, and forced password sync. User confirmed successful login.',
  },
  {
    id: 'sample-mfa',
    ticketId: 'TKT-1045',
    label: 'MFA reset needed',
    rawTicketText: `Customer: Daniel Brooks
Department: Legal
Topic: MFA reset needed
Priority: P1
Business Impact: Legal user cannot access email or case files without MFA.
Work Hindered: Yes
Details: User changed phones and cannot complete MFA. Authenticator app shows no registered accounts. No backup codes available.`,
    parsed: {
      requester: 'Daniel Brooks',
      department: 'Legal',
      topic: 'MFA reset needed',
      affectedSystem: 'Microsoft Entra ID',
      priority: 'P1',
      businessImpact: 'Legal user cannot access email or case files without MFA.',
      workHindered: true,
      symptoms: 'User changed phones and cannot complete MFA.',
      userAlreadyTried: 'Attempted MFA on new phone. No backup codes available.',
      likelyCategory: 'Security & Identity',
      missingInformation: 'Manager attestation, sign-in log review, identity verification method.',
      urgencyRationale: 'P1 Legal access — requires security-reviewed MFA reset per policy.',
    },
    troubleshootingSteps: steps([
      {
        action: 'Verify user identity via video call and employee record match.',
        whyItMatters: 'Legal department MFA reset requires identity proofing per SEC-ID-012.',
        expectedResult: 'Identity confirmed with employee ID and visual verification.',
      },
      {
        action: 'Obtain manager approval for Legal department MFA reset.',
        whyItMatters: 'Privileged/legal access changes require management attestation.',
        expectedResult: 'Manager approval documented in ticket.',
      },
      {
        action: 'Review Entra sign-in logs for suspicious activity before reset.',
        whyItMatters: 'Ensures reset is not masking unauthorized access attempt.',
        expectedResult: 'No anomalous sign-ins; reset authorized.',
      },
      {
        action: 'Reset MFA methods in Entra admin center.',
        whyItMatters: 'Clears old device registration so user can enroll new Authenticator.',
        expectedResult: 'MFA methods cleared; user prompted for new registration.',
      },
      {
        action: 'Guide user through Authenticator registration and backup code storage.',
        whyItMatters: 'Prevents repeat lockout on next device change.',
        expectedResult: 'User registered MFA with backup codes saved securely.',
      },
      {
        action: 'Escalate to security if suspicious sign-in activity or failed verification.',
        whyItMatters: 'Legal privileged access requires security incident path when risk detected.',
        expectedResult: 'Security review ticket opened with sign-in log evidence.',
      },
    ]),
    kbTemplate: {
      title: 'MFA device migration — Microsoft Authenticator reset',
      appliesTo: 'Microsoft Entra ID, Microsoft Authenticator, mobile device changes',
      symptoms: [
        'User cannot approve MFA after phone replacement',
        'Authenticator app shows no registered accounts',
        'Backup codes lost or never generated',
      ],
      resolutionSteps: [
        'Verify user identity via video call and employee record.',
        'Obtain manager approval for sensitive departments.',
        'Review Entra sign-in logs for suspicious activity.',
        'Reset MFA methods in Entra admin center.',
        'Guide user through Authenticator registration and backup code storage.',
      ],
      escalationTrigger:
        'Suspicious sign-in activity, executive/legal privileged access, or failed identity verification.',
      prevention: 'Mandatory backup code generation during onboarding; annual MFA hygiene campaign.',
    },
    likelyResolution:
      'Completed video identity verification and manager approval, reviewed Entra sign-in logs (clean), reset MFA methods, and guided user through Authenticator re-registration with backup codes stored.',
  },
  {
    id: 'sample-printer',
    ticketId: 'TKT-1046',
    label: 'Printer offline',
    rawTicketText: `Customer: Elena Torres
Department: Admin
Topic: Printer offline
Priority: P3
Business Impact: Shared admin wing printer unavailable for 4 users.
Work Hindered: No
Details: HP LaserJet Pro M404 on Admin Wing shows offline for multiple users. Jobs stuck in queue. Printer display shows Ready.`,
    parsed: {
      requester: 'Elena Torres',
      department: 'Admin',
      topic: 'Printer offline',
      affectedSystem: 'Network printer (HP LaserJet Pro M404)',
      priority: 'P3',
      businessImpact: 'Shared admin wing printer unavailable for 4 users.',
      workHindered: false,
      symptoms: 'Printer shows offline in Windows for multiple users; jobs stuck in queue.',
      userAlreadyTried: 'Test print attempted from one workstation. Printer panel shows Ready.',
      likelyCategory: 'Hardware & Peripherals',
      missingInformation: 'Print server spooler status, printer IP ping result, DHCP lease check.',
      urgencyRationale: 'Low urgency — workaround printer available on Floor 2.',
    },
    troubleshootingSteps: steps([
      {
        action: 'Ping printer IP and verify network connectivity.',
        whyItMatters: 'Multi-user offline often indicates network path or IP conflict, not single PC issue.',
        expectedResult: 'Printer responds to ping or network fault identified.',
      },
      {
        action: 'Restart print spooler on central print server PS-01.',
        whyItMatters: 'Stuck spooler service causes offline status across workstations.',
        expectedResult: 'Spooler running; queue clears on test workstation.',
      },
      {
        action: 'Clear stuck print jobs and test from admin workstation.',
        whyItMatters: 'Corrupt jobs can block queue for all users.',
        expectedResult: 'Test page prints successfully or hardware fault suspected.',
      },
      {
        action: 'Check for duplicate DHCP lease or static IP conflict on printer.',
        whyItMatters: 'IP conflicts cause intermittent offline status despite Ready panel.',
        expectedResult: 'Correct IP assigned; no duplicate lease found.',
      },
      {
        action: 'Verify driver/firmware version after recent Windows update.',
        whyItMatters: 'Driver mismatch can cause queue failures on updated clients.',
        expectedResult: 'Driver current or updated successfully.',
      },
      {
        action: 'Escalate to Tier 2/facilities for onsite hardware inspection if network path clean.',
        whyItMatters: 'Hardware failure requires physical service beyond remote L1 scope.',
        expectedResult: 'Onsite dispatch scheduled with workaround documented.',
      },
    ]),
    kbTemplate: {
      title: 'Shared network printer offline — multi-user impact',
      appliesTo: 'Windows print clients, network printers, central print servers',
      symptoms: [
        'Printer shows offline in Windows for multiple users',
        'Jobs stuck in print queue across workstations',
        'Printer panel may show Ready despite client offline status',
      ],
      resolutionSteps: [
        'Verify printer network connectivity and IP assignment.',
        'Restart print spooler on central print server.',
        'Clear stuck jobs and test from admin workstation.',
        'Check for firmware or driver mismatch after recent update.',
        'Dispatch onsite if hardware fault suspected.',
      ],
      escalationTrigger:
        'Hardware failure, VLAN misconfiguration, or print server corruption affecting multiple queues.',
      prevention: 'Reserve static IPs for shared printers; monitor print server spooler health weekly.',
    },
    likelyResolution:
      'Restarted print spooler on PS-01, cleared stuck jobs, identified duplicate DHCP lease on printer IP. Reserved static IP and confirmed test page from admin workstation. Escalated to Tier 2 for onsite inspection when issue recurred.',
  },
  {
    id: 'sample-drive',
    ticketId: 'TKT-1047',
    label: 'Shared drive access denied',
    rawTicketText: `Customer: Anthony Reed
Department: Contracts
Topic: Shared drive access denied
Priority: P2
Business Impact: User cannot access Q2 contract folder before deadline today.
Work Hindered: Yes
Details: Access denied opening \\\\fileserver\\contracts\\2026\\Q2. User had access last week. Explorer shows folder but contents fail to open.`,
    parsed: {
      requester: 'Anthony Reed',
      department: 'Contracts',
      topic: 'Shared drive access denied',
      affectedSystem: 'File server / permissions',
      priority: 'P2',
      businessImpact: 'User cannot access Q2 contract folder before deadline today.',
      workHindered: true,
      symptoms: 'Access denied when opening \\\\fileserver\\contracts\\2026\\Q2.',
      userAlreadyTried: 'Retried from two workstations. Had access last week.',
      likelyCategory: 'File Access & Permissions',
      missingInformation: 'Exact path confirmation, manager approval for group change, current group membership.',
      urgencyRationale: 'P2 contracts deadline today — expedite once approval path clear.',
    },
    troubleshootingSteps: steps([
      {
        action: 'Confirm exact folder path and required permission level (read vs edit).',
        whyItMatters: 'Broad access requests must be scoped to minimum necessary folder.',
        expectedResult: 'Path and permission level documented: \\\\fileserver\\contracts\\2026\\Q2 read/edit.',
      },
      {
        action: 'Verify current AD group membership against access matrix.',
        whyItMatters: 'Recent group cleanup may have removed user from nested security group.',
        expectedResult: 'Missing SG-Contracts-Read or SG-Contracts-Edit membership identified.',
      },
      {
        action: 'Obtain manager approval email for sensitive contract share access.',
        whyItMatters: 'Contract folders require documented approval before ACL/group changes.',
        expectedResult: 'Manager approval attached to ticket.',
      },
      {
        action: 'Add user to appropriate security group and allow 15-minute AD replication.',
        whyItMatters: 'Group-based access is standard remediation for permission denials.',
        expectedResult: 'User added to SG-Contracts-Read; replication window observed.',
      },
      {
        action: 'Validate access and document change in ticket work notes.',
        whyItMatters: 'Confirms fix before closure and supports audit trail.',
        expectedResult: 'User opens Q2 folder successfully; change logged.',
      },
      {
        action: 'Escalate if ACL inheritance broken or compliance hold on folder.',
        whyItMatters: 'Share-level permission conflicts require storage/compliance team.',
        expectedResult: 'Tier 2/storage engaged with path, ACL snapshot, and approval.',
      },
    ]),
    kbTemplate: {
      title: 'Shared drive access denied — permission remediation',
      appliesTo: 'Windows file shares, Active Directory security groups, contract/document shares',
      symptoms: [
        'Access denied when opening network share or subfolder',
        'User previously had access; stopped after role change or group cleanup',
        'Explorer shows folder but contents fail to open',
      ],
      resolutionSteps: [
        'Confirm exact path and required permission level.',
        'Verify AD group membership against access matrix.',
        'Obtain manager approval for sensitive shares.',
        'Add user to appropriate security group; allow AD replication.',
        'Validate access and document change in ticket.',
      ],
      escalationTrigger:
        'ACL inheritance broken, share-level permissions conflict, or legal/compliance hold on folder.',
      prevention:
        'Automate group membership via HR-driven role changes; quarterly access review for contract shares.',
    },
    likelyResolution:
      'Confirmed path and read access need, verified missing SG-Contracts-Read membership after recent cleanup, obtained manager approval, added user to group, validated access after replication. User confirmed Q2 folder access restored.',
  },
  {
    id: 'sample-performance',
    ticketId: 'TKT-1048',
    label: 'Laptop running slow',
    rawTicketText: `Customer: Natalie Chen
Department: Sales
Topic: Laptop running slow
Priority: P2
Business Impact: Teams freezes during client calls; pipeline review at risk.
Work Hindered: Yes
Details: Windows 11 laptop slow after startup. Teams freezes during video calls. Disk at 92% capacity. Fan runs constantly.`,
    parsed: {
      requester: 'Natalie Chen',
      department: 'Sales',
      topic: 'Laptop running slow',
      affectedSystem: 'Windows 11 laptop',
      priority: 'P2',
      businessImpact: 'Teams freezes during client calls; pipeline review at risk.',
      workHindered: true,
      symptoms: 'Slow boot, high disk usage, Teams freezes during video calls.',
      userAlreadyTried: 'Restarted laptop. Closed some browser tabs. Disk reported 92% full.',
      likelyCategory: 'Endpoint Performance',
      missingInformation: 'Task Manager snapshot, SSD health status, startup item list.',
      urgencyRationale: 'P2 sales user — Teams performance critical before afternoon calls.',
    },
    troubleshootingSteps: steps([
      {
        action: 'Check available disk space and clear temp files / Downloads backlog.',
        whyItMatters: 'Low disk space above 90% causes swap/throttle issues and Teams freezes.',
        expectedResult: 'Disk usage below 85%; immediate responsiveness improvement.',
      },
      {
        action: 'Disable non-essential startup applications via Task Manager.',
        whyItMatters: 'Startup bloat increases boot time and background CPU during calls.',
        expectedResult: 'Faster login; fewer background processes during Teams sessions.',
      },
      {
        action: 'Clear Microsoft Teams cache (%appdata%\\Microsoft\\Teams).',
        whyItMatters: 'Corrupt Teams cache is a common cause of call freezes on Windows 11.',
        expectedResult: 'Teams relaunches cleanly; video call test succeeds.',
      },
      {
        action: 'Verify Windows and driver updates are applied.',
        whyItMatters: 'Outdated GPU/audio drivers cause Teams A/V instability.',
        expectedResult: 'Updates current or pending reboot scheduled.',
      },
      {
        action: 'Review Task Manager for OneDrive sync or indexing pegging CPU/disk.',
        whyItMatters: 'Background sync can saturate disk during business hours.',
        expectedResult: 'Sync throttled or scheduled; CPU/disk usage normalized.',
      },
      {
        action: 'Escalate for SSD health assessment if performance persists after cleanup.',
        whyItMatters: 'Degraded SSD causes sustained slowness despite software remediation.',
        expectedResult: 'Hardware assessment scheduled; interim workaround documented.',
      },
    ]),
    kbTemplate: {
      title: 'Windows 11 laptop performance — Teams freeze during calls',
      appliesTo: 'Windows 11 endpoints, Microsoft Teams, sales/remote workers',
      symptoms: [
        'Slow boot and high disk usage after login',
        'Microsoft Teams freezes or drops during video calls',
        'Fan runs constantly with moderate CPU usage',
      ],
      resolutionSteps: [
        'Check available disk space and clear temp files.',
        'Disable non-essential startup applications.',
        'Clear Teams cache.',
        'Verify Windows and driver updates applied.',
        'Schedule hardware assessment if SSD health degraded.',
      ],
      escalationTrigger:
        'Hardware failure indicators, malware suspicion, or performance issues persisting after standard remediation.',
      prevention:
        'Enforce storage alerts at 85% capacity; standardize Teams cache cleanup in quarterly maintenance.',
    },
    likelyResolution:
      'Freed disk space from 92% to 78%, disabled non-essential startup apps, cleared Teams cache, and applied pending Windows updates. User confirmed stable Teams video call during test session.',
  },
];

export function getSampleById(id: string): CopilotSample | undefined {
  return copilotSamples.find((s) => s.id === id);
}

export function getSampleByTicketId(ticketId: string): CopilotSample | undefined {
  return copilotSamples.find((s) => s.ticketId === ticketId);
}

export const defaultSample =
  copilotSamples.find((s) => s.id === 'sample-shared-mailbox') ?? copilotSamples[0];
