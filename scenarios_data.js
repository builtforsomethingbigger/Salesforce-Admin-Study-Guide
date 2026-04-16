const SCENARIOS = {
  1: {
    name: "Salesforce Fundamentals",
    intro: "Before configuring anything, you need to orient yourself — understand what objects exist, how the UI is structured, and how to test safely. These scenarios reflect the first things any admin does when inheriting or setting up a new org.",
    scenarios: [
      {
        id: "1-a",
        title: "Auditing an Inherited Org Before Making Changes",
        tags: ["Navigation", "Setup", "Orientation"],
        situation: "You've just joined a mid-sized e-commerce company as their first dedicated Salesforce Admin. The previous admin left without documentation. Your manager asks you to audit the org before making any changes.",
        objective: "Navigate Setup to understand what's been configured — objects, profiles, users, and installed packages — without modifying anything.",
        steps: [
          {
            task: "Identify Org Details and Edition",
            items: [
              "Go to Setup → Company Settings → Company Information",
              "Note the Salesforce Edition, Org ID, and primary instance (e.g., NA152)",
              "Record available vs. used Salesforce licenses",
              "Note the default language, locale, and time zone — these affect all new users"
            ]
          },
          {
            task: "Audit Existing Objects and Fields",
            items: [
              "Go to Setup → Object Manager",
              "Look for objects with names ending in '__c' — these are custom objects",
              "Click into one custom object and review its Fields & Relationships, Page Layouts, and Record Types",
              "Open Schema Builder for a visual map of object relationships: Setup → Object Manager → Schema Builder"
            ]
          },
          {
            task: "Review Installed Apps and Packages",
            items: [
              "Go to Setup → Apps → App Manager to see all Lightning apps",
              "Go to Setup → Apps → Packaging → Installed Packages to check third-party integrations",
              "Note which apps are visible and which are set as default for which profiles"
            ]
          },
          {
            task: "Check Active Users and Profiles",
            items: [
              "Go to Setup → Users → Users — filter to Active users only",
              "Review what profiles are assigned and how many users are on each",
              "Go to Setup → Users → Profiles — count how many custom profiles exist vs. standard ones"
            ]
          }
        ],
        tip: { type: "practice", text: "Never make changes to a Production org you've just inherited. Document what exists first. If possible, spin up a Full Sandbox to explore safely before touching anything live." }
      },
      {
        id: "1-b",
        title: "Setting Up a Sandbox for a New Configuration Project",
        tags: ["Sandbox", "Environments", "Best Practice"],
        situation: "Your company wants to roll out a new Case management process. The Sales Ops lead has asked for a dedicated environment where the team can build and test without affecting any live users or data.",
        objective: "Choose the right sandbox type, create it, and establish a naming convention your team can follow going forward.",
        steps: [
          {
            task: "Choose the Right Sandbox Type",
            items: [
              "For config-only work with no real data needed: Developer sandbox is sufficient",
              "For testing with realistic data volume: Developer Pro or Partial Copy is better",
              "For full UAT before go-live with real records: Full sandbox is required",
              "For this project (new Case process, config-only): Developer sandbox is the right call"
            ]
          },
          {
            task: "Create the Sandbox",
            items: [
              "Go to Setup → Environments → Sandboxes → New Sandbox",
              "Name: Use a project-type convention like 'CaseMgmt-Dev'",
              "Description: Describe the project and the date created",
              "Create From: Production",
              "Select the Developer sandbox license and click Next",
              "Leave Apex Class blank unless running a specific class post-copy",
              "Click Create — provisioning typically takes a few minutes to a few hours"
            ]
          },
          {
            task: "Log In and Verify the Sandbox",
            items: [
              "Open the sandbox: Setup → Environments → Sandboxes → Login button",
              "Verify the sandbox name appears in the top bar",
              "Confirm no live production data is present — check Accounts and Cases tabs",
              "Begin all configuration in the sandbox — never directly in Production"
            ]
          }
        ],
        tip: { type: "exam", text: "Full sandboxes take the longest to provision. Developer sandboxes are fastest. You 'refresh' a sandbox (not recreate it) to get a new copy of Production. Refreshing overwrites everything in the existing sandbox." }
      },
      {
        id: "1-c",
        title: "Mapping a Business Data Model to Salesforce Objects",
        tags: ["Schema Builder", "Data Model", "Planning"],
        situation: "A startup is deploying Salesforce for the first time. The admin needs to map the company's real-world data — clients, projects, invoices, and contacts — to Salesforce objects before any building begins.",
        objective: "Use Schema Builder to visualize standard relationships, then identify which business entities need custom objects vs. standard ones.",
        steps: [
          {
            task: "Open Schema Builder and Review Standard Relationships",
            items: [
              "Go to Setup → Object Manager → Schema Builder",
              "Select 'Clear All' then add: Account, Contact, Opportunity, Lead, Case",
              "Review the relationship lines — Contact links to Account; Opportunity links to Account",
              "Toggle 'Show Field Names' to see field-level details"
            ]
          },
          {
            task: "Map Business Entities to Salesforce Objects",
            items: [
              "Match 'Clients' → Account (companies you work with)",
              "Match 'Client contacts' → Contact (individual people at those companies)",
              "Match 'Active deals' → Opportunity (revenue-generating engagements)",
              "Flag entities with no standard match — 'Project' and 'Invoice' likely need custom objects",
              "Document your mapping before building anything"
            ]
          },
          {
            task: "Plan Custom Object Relationships",
            items: [
              "Decide: does 'Project' relate to Account only, or also to Opportunity?",
              "Decide: should 'Invoice' be a child of Account (Lookup) or Opportunity (Master-Detail)?",
              "Use Master-Detail when the child record has no meaning without the parent — enables Roll-Up Summaries",
              "Use Lookup when the child can exist independently",
              "Add planned custom objects to Schema Builder to preview the complete data model before building"
            ]
          }
        ],
        tip: { type: "practice", text: "Schema planning is the most valuable time you'll spend before building. Changing a relationship type — especially from Master-Detail to Lookup — after data exists is painful and often causes data loss." }
      }
    ]
  },

  2: {
    name: "All Users",
    intro: "Org-wide settings affect every single user. Getting these right before onboarding anyone saves hours of cleanup. These scenarios reflect real decisions admins make when setting up or inheriting a multi-user org.",
    scenarios: [
      {
        id: "2-a",
        title: "Onboarding a Remote Team Across Multiple Time Zones",
        tags: ["Users", "Locale", "Company Settings"],
        situation: "A consulting firm is onboarding 12 new employees across New York, London, and Singapore. Each person's Salesforce records should display dates, times, and numbers in their local format, while reporting stays in the company's base currency (USD).",
        objective: "Set correct company defaults, then configure individual user locale overrides for each regional group.",
        steps: [
          {
            task: "Verify Company-Wide Defaults",
            items: [
              "Go to Setup → Company Settings → Company Information",
              "Confirm the Default Language is English, Default Locale is English (United States)",
              "Confirm the corporate currency is USD",
              "Confirm you have enough Salesforce licenses for all 12 new users"
            ]
          },
          {
            task: "Create Users with Regional Locale Overrides",
            items: [
              "Go to Setup → Users → Users → New User",
              "For New York users: Time Zone = America/New_York, Locale = English (United States)",
              "For London users: Time Zone = Europe/London, Locale = English (United Kingdom)",
              "For Singapore users: Time Zone = Asia/Singapore, Locale = English (Singapore)",
              "Set each user's role, profile, and manager before saving"
            ]
          },
          {
            task: "Verify Locale Settings Display Correctly",
            items: [
              "Log in as a London user via Setup → Users → Login link",
              "Create a test Opportunity with a close date and amount",
              "Confirm the date displays in DD/MM/YYYY format",
              "Confirm number separators match UK conventions (e.g., 1,000.00 vs. 1.000,00)",
              "Log out and verify the same record shows MM/DD/YYYY for US users"
            ]
          }
        ],
        tip: { type: "exam", text: "Company Information locale = the DEFAULT for new users. Individual user settings OVERRIDE those defaults. The locale controls how data is DISPLAYED — not how it is stored in the database." }
      },
      {
        id: "2-b",
        title: "Enabling Multi-Currency for a Global Sales Team",
        tags: ["Currencies", "Advanced Currency Management", "Opportunities"],
        situation: "A software company has expanded into Europe and Latin America. The sales team closes deals in EUR, GBP, and BRL, but finance reports everything in USD. The CFO requires that historical deal values not change when exchange rates fluctuate.",
        objective: "Enable multiple currencies, add required currencies with conversion rates, and activate Advanced Currency Management to lock historical opportunity values.",
        steps: [
          {
            task: "Enable Multiple Currencies",
            items: [
              "Go to Setup → Company Settings → Company Information → Edit",
              "Check 'Activate Multiple Currencies' — note: this cannot be undone",
              "Save"
            ]
          },
          {
            task: "Add Required Currencies",
            items: [
              "Go to Setup → Company Settings → Manage Currencies",
              "Click 'New' to add each currency: EUR, GBP, BRL",
              "Set a conversion rate for each relative to USD using a reliable source",
              "Mark each new currency as Active"
            ]
          },
          {
            task: "Enable Advanced Currency Management",
            items: [
              "In Manage Currencies, click 'Enable' next to Advanced Currency Management",
              "Confirm the warning — ACM locks exchange rates on Opportunities to the rate in effect at Close Date",
              "Click 'Manage Dated Exchange Rates' and add today's rates as the starting dated entry",
              "Going forward, add new dated rates each time rates change"
            ]
          },
          {
            task: "Test the Configuration",
            items: [
              "Create a test Opportunity with Currency = EUR and Amount = 10,000",
              "Confirm the converted USD amount appears in parentheses next to the amount",
              "Change the Close Date to a future month — confirm the rate used reflects the dated rate for that period",
              "Verify that existing Opportunities show their original USD value unchanged"
            ]
          }
        ],
        tip: { type: "warn", text: "Once you enable Multiple Currencies, you cannot turn it off. Once ACM is enabled, you cannot disable it either. Always test in a Sandbox before enabling in Production." }
      },
      {
        id: "2-c",
        title: "Securely Offboarding a Departing Employee",
        tags: ["Users", "Deactivation", "Security", "Mass Transfer"],
        situation: "A senior sales rep is leaving the company. They own 47 open Opportunities and are listed as the primary contact on 12 accounts. Their manager needs ownership of those records before the rep's last day, and their access must be revoked immediately upon departure.",
        objective: "Transfer all record ownership, revoke active sessions, and deactivate the user — in the right order.",
        steps: [
          {
            task: "Transfer Record Ownership Before Deactivating",
            items: [
              "Go to Setup → Data → Mass Transfer Records",
              "Select 'Opportunities' → transfer from the departing rep to their manager",
              "Repeat for Accounts and any other objects they own",
              "Run a report filtered to the rep as owner across key objects to catch anything missed"
            ]
          },
          {
            task: "Revoke Active Sessions Immediately",
            items: [
              "Go to Setup → Users → Users → Click the departing user's name",
              "Scroll to the bottom → click 'Revoke All Sessions'",
              "This forces immediate logout from all devices and browsers"
            ]
          },
          {
            task: "Deactivate the User",
            items: [
              "Go to Setup → Users → Users → Click Edit next to the user",
              "Uncheck the 'Active' checkbox → Save",
              "The user can no longer log in and their Salesforce license is freed up",
              "Note: the user account cannot be deleted — it is permanently retained in the system"
            ]
          },
          {
            task: "Use Freeze as an Interim Option if Needed",
            items: [
              "If you need to block access immediately but aren't ready to deactivate: open the user record and click 'Freeze'",
              "Freeze blocks login without deactivating — group memberships and automations stay intact",
              "Unfreeze or fully deactivate once the transition is complete"
            ]
          }
        ],
        tip: { type: "exam", text: "Users can never be deleted in Salesforce — only deactivated. A deactivated user's records, history, and reports remain intact. Deactivating frees their license for reassignment to a new hire." }
      }
    ]
  },

  3: {
    name: "Feature & Object Access",
    intro: "Controlling what users can see and do is one of the most critical admin responsibilities. These scenarios cover real access-control decisions — when to use profiles vs. permission sets, and how to protect sensitive fields.",
    scenarios: [
      {
        id: "3-a",
        title: "Designing a Least-Privilege Access Model for Three Teams",
        tags: ["Profiles", "Permission Sets", "Access Design"],
        situation: "A healthcare company runs three teams in Salesforce: Sales, Support, and Finance. Sales reps need full CRM access. Support agents need Cases and Knowledge but not Opportunities. Finance needs read-only access to Opportunities and Accounts for reporting but should never edit records.",
        objective: "Design and configure a profile + permission set structure that gives each team exactly what they need — no more, no less.",
        steps: [
          {
            task: "Create the Three Base Profiles",
            items: [
              "Go to Setup → Users → Profiles",
              "Clone 'Minimum Access - Salesforce' three times: name them 'Sales Rep', 'Support Agent', 'Finance Viewer'",
              "On 'Sales Rep': enable CRED on Account, Contact, Opportunity, Lead, Case",
              "On 'Support Agent': enable CRED on Case; Read-only on Account and Contact; no access to Opportunity",
              "On 'Finance Viewer': Read-only on Account and Opportunity; no access to Case, Lead, or Contact edit"
            ]
          },
          {
            task: "Identify What Permission Sets Are Needed",
            items: [
              "Some Sales reps are 'Team Leads' who need to manage pipeline across the team — additive, perfect for a Permission Set",
              "Create a Permission Set called 'Sales Team Lead' with View All on Opportunity",
              "Some Support agents also handle billing disputes — create a 'Billing Access' Permission Set",
              "Assign Permission Sets only to specific users who need them — not to everyone on a profile"
            ]
          },
          {
            task: "Test Each Profile's Access",
            items: [
              "Log in as a test user with each profile via Setup → Users → Login link",
              "Verify Sales Rep can create and edit Opportunities",
              "Verify Support Agent cannot see the Opportunities tab",
              "Verify Finance Viewer can open but not edit an Opportunity",
              "Verify the Sales Team Lead permission set grants View All as expected"
            ]
          }
        ],
        tip: { type: "exam", text: "Profiles set the FLOOR. Permission Sets can only raise the ceiling — they add access but can never remove what a profile already grants. The only exception: Muting Permission Sets inside a Permission Set Group." }
      },
      {
        id: "3-b",
        title: "Hiding Sensitive Salary Data from All Non-HR Users",
        tags: ["Field-Level Security", "FLS", "Sensitive Data"],
        situation: "An HR team tracks employee compensation data on a custom object in Salesforce. A 'Base Salary' currency field exists on the Employee record. Only HR Managers and System Admins should see it. All other users — including managers of those employees — should never see it, even if the field is on the page layout.",
        objective: "Configure FLS to hide the Base Salary field from all profiles except HR Manager, and verify it is invisible across the UI, reports, and list views.",
        steps: [
          {
            task: "Set FLS to Hidden for All Profiles",
            items: [
              "Go to Setup → Object Manager → Employee → Fields & Relationships",
              "Click on the 'Base Salary' field → click 'Set Field-Level Security'",
              "Uncheck 'Visible' for ALL profiles listed",
              "Save — the field is now globally hidden"
            ]
          },
          {
            task: "Grant Visibility to HR Manager Profile Only",
            items: [
              "Return to the Field-Level Security settings for Base Salary",
              "Find the 'HR Manager' profile row",
              "Check 'Visible' and leave 'Read-Only' unchecked (so HR Managers can edit it)",
              "System Administrator profile already has full visibility by default",
              "Save"
            ]
          },
          {
            task: "Verify FLS Enforcement",
            items: [
              "Log in as a standard user (non-HR Manager)",
              "Open an Employee record — confirm Base Salary does not appear anywhere on the page",
              "Navigate to Reports → New Report on the Employee object — confirm Base Salary is not available as a column",
              "Log in as an HR Manager — confirm the field is visible and editable"
            ]
          }
        ],
        tip: { type: "exam", text: "FLS Hidden means invisible everywhere: page layout, reports, list views, and API. Even if the field is on the page layout, FLS wins. A field hidden by FLS cannot be seen by that user no matter what." }
      },
      {
        id: "3-c",
        title: "Bundling Permissions with a Permission Set Group",
        tags: ["Permission Set Groups", "Muting Permission Sets", "Advanced Access"],
        situation: "A retail company has 'Regional Managers' who need capabilities from three different permission sets: Territory Management, Campaign Creation, and Advanced Reporting. The Advanced Reporting permission set includes export access that Regional Managers should NOT have due to data policy.",
        objective: "Bundle the three permission sets into a group, then suppress the specific export permission using a Muting Permission Set.",
        steps: [
          {
            task: "Create the Permission Set Group",
            items: [
              "Go to Setup → Users → Permission Set Groups → New",
              "Name: 'Regional Manager Access'",
              "Save → click 'Permission Sets in Group'",
              "Add: Territory Management, Campaign Creation, Advanced Reporting",
              "Save"
            ]
          },
          {
            task: "Create and Add a Muting Permission Set",
            items: [
              "Inside the Permission Set Group, click 'Muting Permission Set for Group'",
              "Click 'New Muting Permission Set' → name: 'Remove Export Access'",
              "In the muting set, find and enable the 'Export Reports' permission",
              "Enabling a permission inside a Muting Set suppresses it for the whole group",
              "Save and return to the group"
            ]
          },
          {
            task: "Assign the Group and Verify",
            items: [
              "Go to Setup → Users → Users → select a Regional Manager",
              "Click 'Permission Set Group Assignments' → Edit Assignments",
              "Add 'Regional Manager Access' → Save",
              "Log in as that user and verify: territory, campaign, and reporting access work",
              "Verify the Export button on reports is not available"
            ]
          }
        ],
        tip: { type: "exam", text: "Muting Permission Sets can ONLY be used inside Permission Set Groups. They cannot be assigned directly to users. Enabling a permission in a Muting Set removes it from the group's effective access — counterintuitive but important to remember." }
      }
    ]
  },

  4: {
    name: "Record Access",
    intro: "The sharing model is the most nuanced area of Salesforce administration. These scenarios walk through real decisions about who should see which records and which tools to use to control that visibility.",
    scenarios: [
      {
        id: "4-a",
        title: "Building a Territory-Based Sales Org with Role Hierarchy",
        tags: ["OWDs", "Role Hierarchy", "Private Access"],
        situation: "A commercial insurance company has 3 sales regions: East, West, and Central. Reps should only see their own Opportunities. Regional Managers should see all Opportunities in their region. The VP of Sales needs visibility into all Opportunities across all regions.",
        objective: "Set OWDs to Private, build the correct role hierarchy, and verify visibility at each level.",
        steps: [
          {
            task: "Set OWDs to Private",
            items: [
              "Go to Setup → Security → Sharing Settings → Edit (Org-Wide Defaults section)",
              "Set Opportunity to 'Private'",
              "Set Account to 'Private' for consistency",
              "Set Contact to 'Private'",
              "Save — all record access is now owner-only by default"
            ]
          },
          {
            task: "Build the Role Hierarchy",
            items: [
              "Go to Setup → Users → Roles → Set Up Roles",
              "Create top-level role: 'VP of Sales'",
              "Under VP of Sales: create 'East Regional Manager', 'West Regional Manager', 'Central Regional Manager'",
              "Under each manager: create an 'Account Executive' role for that region",
              "Assign each user to their appropriate role via their User record"
            ]
          },
          {
            task: "Verify Visibility at Each Level",
            items: [
              "Log in as an East AE — confirm they see only their own Opportunities",
              "Log in as the East Regional Manager — confirm they see all East AE Opportunities",
              "Log in as the VP of Sales — confirm they see Opportunities from all three regions",
              "Confirm there is no cross-region visibility between AEs"
            ]
          }
        ],
        tip: { type: "exam", text: "Role Hierarchy opens visibility UPWARD — managers see records owned by anyone below them in the hierarchy. It does not create peer visibility. Set OWDs to the most restrictive level first, then rely on the hierarchy and sharing rules to open access." }
      },
      {
        id: "4-b",
        title: "Sharing High-Value Opportunities with a Specialist Team",
        tags: ["Sharing Rules", "Public Groups", "Criteria-Based Sharing"],
        situation: "A media company's sales teams own Opportunities in their respective territories. A new 'Strategic Accounts' team needs to collaborate on any Opportunity over $500,000, regardless of which territory owns it. They need read/write access.",
        objective: "Create a criteria-based Sharing Rule to give the Strategic Accounts team edit access to high-value Opportunities.",
        steps: [
          {
            task: "Create a Public Group for the Strategic Accounts Team",
            items: [
              "Go to Setup → Users → Public Groups → New",
              "Name: 'Strategic Accounts Team'",
              "Add all Strategic Accounts team members and/or their Role",
              "Save"
            ]
          },
          {
            task: "Create the Criteria-Based Sharing Rule",
            items: [
              "Go to Setup → Security → Sharing Settings",
              "Scroll to the Opportunity Sharing Rules section → New",
              "Rule Name: 'High Value Opps - Strategic Team'",
              "Rule Type: 'Based on criteria'",
              "Criteria: Opportunity Amount GREATER THAN 500000",
              "Share with: Public Group → Strategic Accounts Team",
              "Access Level: Read/Write",
              "Save"
            ]
          },
          {
            task: "Validate the Rule",
            items: [
              "Log in as a Strategic Accounts team member",
              "Confirm they can view and edit an Opportunity over $500K owned by a rep outside their role",
              "Confirm they cannot see or edit an Opportunity under $500K owned by that same rep",
              "Confirm the original rep's access is unaffected"
            ]
          }
        ],
        tip: { type: "exam", text: "Sharing Rules can ONLY open access — never restrict it. You cannot share records with a Profile. Sharing targets must be Roles, Public Groups, Queues, or Territories. Criteria-based rules evaluate field values on the record itself." }
      },
      {
        id: "4-c",
        title: "Pooling Support Cases Across a Tiered Queue System",
        tags: ["Queues", "Cases", "Shared Workload"],
        situation: "A SaaS support team handles three tiers of cases: Tier 1 (general), Tier 2 (technical), and Tier 3 (escalations). Cases should be pooled by tier so any available agent can pick one up, instead of being pre-assigned and sitting idle on one person's list.",
        objective: "Create queues for each tier, assign agents, and configure list views so agents see unassigned cases in their queue.",
        steps: [
          {
            task: "Create the Three Tier Queues",
            items: [
              "Go to Setup → Users → Queues → New",
              "Queue Label: 'Tier 1 Support', Supported Objects: Case",
              "Queue Members: add all Tier 1 agents by user or role",
              "Repeat for Tier 2 and Tier 3 with their respective agents",
              "Save all three queues"
            ]
          },
          {
            task: "Create Queue-Filtered List Views",
            items: [
              "Navigate to the Cases tab → New List View",
              "Name: 'Tier 1 Unassigned'",
              "Filter: Case Owner equals Queue: Tier 1 Support AND Status not equal to Closed",
              "Visibility: share with Tier 1 agents only",
              "Repeat for Tier 2 and Tier 3"
            ]
          },
          {
            task: "Test Queue Behavior",
            items: [
              "Create a new Case and assign the owner to 'Tier 1 Support' queue",
              "Log in as a Tier 1 agent — confirm the Case appears in the 'Tier 1 Unassigned' list view",
              "Have the agent take ownership (change owner to themselves) — confirm it disappears from the queue view",
              "Confirm a Tier 2 agent cannot see the Tier 1 list view"
            ]
          }
        ],
        tip: { type: "practice", text: "All queue members get Full Access to every record assigned to the queue. This is what makes queues effective for shared workloads — anyone can pick up and own a record from the pool." }
      }
    ]
  },

  5: {
    name: "Customize Standard Functionality",
    intro: "Fields are the foundation of your data model. These scenarios cover real decisions admins face when building new fields — including relationship types, formula logic, and the consequences of getting it wrong.",
    scenarios: [
      {
        id: "5-a",
        title: "Building a Controlling and Dependent Picklist",
        tags: ["Picklists", "Field Dependency", "Data Quality"],
        situation: "A manufacturing company sells across three categories — Hardware, Software, and Services — each with distinct subcategories. Users currently type both as free text, producing inconsistent data that breaks reports. A controlled picklist pair will enforce valid combinations.",
        objective: "Create a Controlling picklist for Category and a Dependent picklist for Subcategory, so the available subcategory options change based on which category is selected.",
        steps: [
          {
            task: "Create the Controlling Picklist",
            items: [
              "Go to Setup → Object Manager → Product → Fields & Relationships → New",
              "Data Type: Picklist",
              "Field Label: 'Product Category'",
              "Values: Hardware, Software, Services",
              "Complete the wizard (FLS and page layout steps) → Save"
            ]
          },
          {
            task: "Create the Dependent Picklist with All Values",
            items: [
              "Create another new Picklist field: 'Product Subcategory'",
              "Add ALL possible values: Servers, Workstations, Peripherals, ERP, CRM, Security, Implementation, Training, Support",
              "Save the field — do not restrict values yet; that happens in the Field Dependency setup"
            ]
          },
          {
            task: "Configure the Field Dependency",
            items: [
              "Go to Setup → Object Manager → Product → Fields & Relationships → Field Dependencies → New",
              "Controlling Field: Product Category",
              "Dependent Field: Product Subcategory",
              "In the matrix, click each controlling column:",
              "For 'Hardware': check Servers, Workstations, Peripherals",
              "For 'Software': check ERP, CRM, Security",
              "For 'Services': check Implementation, Training, Support",
              "Save — the subcategory now filters based on category selection"
            ]
          }
        ],
        tip: { type: "exam", text: "The Controlling field must be a Picklist or Checkbox. Field Dependency only filters which options appear in the dependent field — it does not automatically make the dependent field required." }
      },
      {
        id: "5-b",
        title: "Pulling Parent Account Data Onto a Contact with a Cross-Object Formula",
        tags: ["Formula Fields", "Cross-Object", "Contacts"],
        situation: "A B2B sales team uses Contact records as their primary working object. Reps constantly navigate to the parent Account just to see the Industry field. A formula field on Contact can surface this without any navigation.",
        objective: "Create a formula field on Contact that automatically displays the Industry from the related Account record.",
        steps: [
          {
            task: "Create the Formula Field on Contact",
            items: [
              "Go to Setup → Object Manager → Contact → Fields & Relationships → New",
              "Data Type: Formula, Return Type: Text",
              "Field Label: 'Account Industry'",
              "Click Next to open the formula editor"
            ]
          },
          {
            task: "Write the Cross-Object Formula",
            items: [
              "Formula: Account.Industry",
              "This uses dot notation to traverse the standard Lookup from Contact to Account",
              "Click 'Check Syntax' — confirm no errors appear",
              "Set Blank Field Handling: 'Treat blank fields as blanks'",
              "Proceed through FLS and page layout steps → Save"
            ]
          },
          {
            task: "Add Null Handling for Unlinked Contacts",
            items: [
              "Edit the formula to handle Contacts without an Account:",
              "IF(ISBLANK(Account.Industry), 'No Account', Account.Industry)",
              "Check Syntax → Save",
              "Test: open a Contact linked to an Account — field should show Industry",
              "Test: open a Contact with no Account — field should show 'No Account'"
            ]
          }
        ],
        tip: { type: "exam", text: "Cross-object formulas use dot notation to traverse relationships up to 10 levels deep. Formula fields are read-only and cannot be used as the source field for a Roll-Up Summary." }
      },
      {
        id: "5-c",
        title: "Tracking Total Open Pipeline Value on Each Account",
        tags: ["Roll-Up Summary", "Opportunity", "Account"],
        situation: "Account managers want to see the total value of all open Opportunities directly on each Account record — updated automatically as deals are created, modified, or closed — without running a report.",
        objective: "Create a Roll-Up Summary field on Account that sums the Amount of all active (non-closed) Opportunities.",
        steps: [
          {
            task: "Create the Roll-Up Summary Field",
            items: [
              "Go to Setup → Object Manager → Account → Fields & Relationships → New",
              "Data Type: Roll-Up Summary",
              "Field Label: 'Open Pipeline Value'",
              "Click Next"
            ]
          },
          {
            task: "Configure the Roll-Up",
            items: [
              "Summarized Object: Opportunities",
              "Roll-Up Type: SUM",
              "Field to Aggregate: Amount",
              "Filter Criteria: Stage NOT EQUAL TO 'Closed Won' AND Stage NOT EQUAL TO 'Closed Lost'",
              "Complete FLS and page layout steps → Save"
            ]
          },
          {
            task: "Test Automatic Recalculation",
            items: [
              "Open an Account with multiple Opportunities in various stages",
              "Verify Open Pipeline Value matches the sum of non-closed Opportunity amounts",
              "Change one Opportunity to Closed Won — confirm the field decreases automatically",
              "Create a new Opportunity on the Account — confirm the field increases automatically"
            ]
          }
        ],
        tip: { type: "practice", text: "Roll-Up Summary fields are only available on the master side of a Master-Detail relationship — with one exception: Salesforce natively supports them on Account for the standard Opportunity object even though it's a Lookup." }
      }
    ]
  },

  6: {
    name: "Customize the UI",
    intro: "A well-designed UI reduces training time and errors. These scenarios cover page layouts, record types, dynamic forms, and app customization — all the tools that shape what users actually experience in Salesforce.",
    scenarios: [
      {
        id: "6-a",
        title: "Creating Separate Page Layouts for Enterprise vs. SMB Accounts",
        tags: ["Page Layouts", "Record Types", "Profiles"],
        situation: "A SaaS company sells to both Enterprise and SMB clients. Enterprise reps need fields like Contract Value, Renewal Date, and Executive Sponsor on Account records. SMB reps don't use those fields and find them distracting. Both teams use the same Account object.",
        objective: "Create two Record Types with different page layouts, assigned to the correct profiles.",
        steps: [
          {
            task: "Create Two Page Layouts",
            items: [
              "Go to Setup → Object Manager → Account → Page Layouts",
              "Clone the existing layout twice: name them 'Enterprise Account Layout' and 'SMB Account Layout'",
              "On the Enterprise layout: add a 'Contract Details' section with Contract Value, Renewal Date, Executive Sponsor",
              "On the SMB layout: remove those fields — keep Name, Phone, Website, Industry, Annual Revenue only"
            ]
          },
          {
            task: "Create the Record Types",
            items: [
              "Go to Setup → Object Manager → Account → Record Types → New",
              "Record Type Name: 'Enterprise' — assign 'Enterprise Account Layout' to the Enterprise Sales profile",
              "Create another: 'SMB' — assign 'SMB Account Layout' to the SMB Sales profile",
              "Set SMB as the default for the SMB profile"
            ]
          },
          {
            task: "Verify the Configuration",
            items: [
              "Log in as an Enterprise rep — create a new Account, confirm Enterprise layout appears",
              "Verify the Contract Details section is present with the relevant fields",
              "Log in as an SMB rep — create an Account, confirm only the simplified layout appears",
              "Confirm neither rep sees the other's record type in the picklist during creation"
            ]
          }
        ],
        tip: { type: "exam", text: "Record Types control which page layout a user sees AND which picklist values they can choose. Account does NOT require a Business Process — only Opportunity, Lead, and Case need one before a Record Type can be created." }
      },
      {
        id: "6-b",
        title: "Using Dynamic Forms to Show Fields Contextually",
        tags: ["Dynamic Forms", "Lightning App Builder", "Conditional Visibility"],
        situation: "An insurance company's Opportunity records show all fields all the time — life insurance fields, P&C fields, annuity fields — cluttering the page for every rep regardless of what they sell. Fields should only show when they're relevant to the product type selected.",
        objective: "Upgrade a record page to Dynamic Forms and apply conditional visibility rules so only relevant field groups appear based on the selected product type.",
        steps: [
          {
            task: "Upgrade the Record Page to Dynamic Forms",
            items: [
              "Open an Opportunity record → Gear icon → Edit Page",
              "Click on the existing 'Fields & Buttons' component on the canvas",
              "In the properties panel, click 'Upgrade Now' to convert to Dynamic Forms",
              "Confirm the upgrade — fields become individual components on the canvas"
            ]
          },
          {
            task: "Group Fields into Product-Specific Sections",
            items: [
              "Drag a new 'Field Section' onto the canvas — title: 'Life Insurance Details'",
              "Add life-specific fields: Coverage Amount, Insured Name, Policy Term",
              "Add another section: 'Property & Casualty Details' with P&C-specific fields",
              "Leave shared fields (Account, Close Date, Stage, Amount) outside conditional sections"
            ]
          },
          {
            task: "Apply Conditional Visibility Rules",
            items: [
              "Click the 'Life Insurance Details' section on the canvas",
              "In the right panel, click 'Add Filter' under Component Visibility",
              "Rule: Opportunity.Product_Type__c EQUALS 'Life Insurance'",
              "Click the 'P&C Details' section → Add Filter",
              "Rule: Opportunity.Product_Type__c EQUALS 'Property & Casualty'",
              "Save and Activate → test by changing the Product Type on a live record"
            ]
          }
        ],
        tip: { type: "practice", text: "After upgrading to Dynamic Forms, the page must be re-Activated (not just Saved) for changes to go live. If multiple profiles use the same page, visibility conditions referencing a field hidden by FLS for some profiles will cause that section to never appear for those users." }
      },
      {
        id: "6-c",
        title: "Guiding Reps Through a Standardized Sales Process with Path",
        tags: ["Path", "Business Process", "Opportunity", "Coaching"],
        situation: "A B2B SaaS company wants to standardize how reps advance deals. Each pipeline stage should surface the key fields reps need to update before moving forward, along with coaching notes on what 'good' looks like at that stage.",
        objective: "Create a Sales Process, link it to a Record Type, and configure a Path with stage-specific key fields and guidance text.",
        steps: [
          {
            task: "Create the Sales Process",
            items: [
              "Go to Setup → Object Manager → Opportunity → Sales Processes → New",
              "Process Name: 'B2B SaaS Pipeline'",
              "Select active stages: Prospecting, Qualification, Needs Analysis, Proposal Sent, Negotiation, Closed Won, Closed Lost",
              "Mark Closed Won and Closed Lost as closed stages",
              "Save"
            ]
          },
          {
            task: "Create the Record Type and Link the Process",
            items: [
              "Go to Setup → Object Manager → Opportunity → Record Types → New",
              "Name: 'B2B SaaS Deal', Sales Process: B2B SaaS Pipeline",
              "Assign the appropriate page layout",
              "Assign to the Account Executive and Sales Manager profiles",
              "Save"
            ]
          },
          {
            task: "Configure Path with Key Fields and Coaching",
            items: [
              "Go to Setup → User Interface → Path Settings → Enable Path → New Path",
              "Object: Opportunity, Record Type: B2B SaaS Deal, Picklist: Stage",
              "For Qualification stage: Key Fields = Next Step, Amount, Close Date",
              "For Proposal Sent: Key Fields = Amount, Competitors, Expected Revenue",
              "Add Guidance for Success text for each stage — coaching tips reps see when they hover the stage",
              "Activate the Path"
            ]
          },
          {
            task: "Add Path to the Record Page",
            items: [
              "Open an Opportunity → Gear icon → Edit Page",
              "Drag the 'Path' Lightning component to the top of the canvas",
              "Select your configured Path in the properties panel",
              "Save and Activate → test by moving an Opportunity through stages"
            ]
          }
        ],
        tip: { type: "exam", text: "Opportunity, Lead, and Case Record Types MUST be linked to a Business Process. Account Record Types use only page layouts — no Business Process required." }
      }
    ]
  },

  7: {
    name: "Data Management",
    intro: "Data quality is an admin's ongoing responsibility. These scenarios cover importing from external systems, cleaning duplicates, and performing bulk updates — along with the tools and best practices for each.",
    scenarios: [
      {
        id: "7-a",
        title: "Migrating Contact Records from a Legacy CRM",
        tags: ["Data Loader", "Field Mapping", "Import"],
        situation: "A company is migrating 30,000 Contact records from a legacy CRM. The export includes standard fields (name, email, phone) plus several custom fields that don't yet exist in Salesforce. Contacts need to be linked to existing Account records in Salesforce.",
        objective: "Prepare the data, create missing fields, and import with Data Loader — including Account ID matching.",
        steps: [
          {
            task: "Prepare the Source Data",
            items: [
              "Export from the legacy system as a CSV",
              "Identify columns that map to standard Salesforce fields vs. unmapped custom fields",
              "Clean: remove duplicate emails, normalize phone formats, fill in required fields",
              "Add an 'AccountId' column — export existing Salesforce Accounts to a separate CSV",
              "Use VLOOKUP in Excel to match company names to Salesforce Account IDs",
              "Populate the AccountId column in the Contact import file"
            ]
          },
          {
            task: "Create Missing Custom Fields in Salesforce",
            items: [
              "For each legacy field with no Salesforce equivalent: Setup → Object Manager → Contact → Fields & Relationships → New",
              "Choose the correct data type for each field",
              "Note the exact API field names (e.g., Legacy_CRM_ID__c) — needed for Data Loader mapping"
            ]
          },
          {
            task: "Import with Data Loader",
            items: [
              "Open Data Loader → Insert → Contact object",
              "Load the prepared CSV",
              "Map columns: First Name → FirstName, Last Name → LastName, Email → Email, AccountId → AccountId",
              "Map custom fields using their API names",
              "Run a test import of 50 records first to validate field mapping",
              "Review the success file (contains assigned Record IDs) and error file before running the full import"
            ]
          }
        ],
        tip: { type: "practice", text: "Always keep the success file from Data Loader imports — it contains the Salesforce Record IDs assigned to each row. You'll need those IDs if you ever need to update or roll back those records." }
      },
      {
        id: "7-b",
        title: "Preventing and Surfacing Duplicate Account Records",
        tags: ["Duplicate Management", "Matching Rules", "Data Quality"],
        situation: "After a company acquisition, the combined Salesforce org contains thousands of duplicate Account records — same company, different spellings, different owners. Finance can't get accurate revenue rollups. The team needs a way to prevent new duplicates and surface existing ones for cleanup.",
        objective: "Configure Matching and Duplicate Rules to block future duplicates, then use reports to identify existing ones.",
        steps: [
          {
            task: "Create a Matching Rule for Accounts",
            items: [
              "Go to Setup → Data → Duplicate Management → Matching Rules → New",
              "Object: Account",
              "Rule Name: 'Account Name Fuzzy Match'",
              "Matching Criteria: Account Name — Method: Fuzzy (catches different spellings)",
              "Secondary criterion: Website — Method: Exact",
              "Activate the rule"
            ]
          },
          {
            task: "Create a Duplicate Rule",
            items: [
              "Go to Setup → Data → Duplicate Management → Duplicate Rules → New",
              "Object: Account, Matching Rule: Account Name Fuzzy Match",
              "Action on Create: Alert (warn the user but allow save initially — switch to Block once validated)",
              "Action on Edit: Alert",
              "Activate the rule"
            ]
          },
          {
            task: "Surface Existing Duplicates for Cleanup",
            items: [
              "Go to Reports → New Report → Accounts",
              "Group by Account Name, add columns: Owner, Created Date, Number of Contacts, Number of Opportunities",
              "Export to CSV and sort by Account Name to visually spot duplicates",
              "To merge: open the 'master' Account → click 'Find Duplicates' or 'Merge Accounts'",
              "Note: merging is irreversible — back up data before merging"
            ]
          }
        ],
        tip: { type: "warn", text: "Merging Account records is permanent. Always export the affected records before merging. You can merge up to 3 duplicate Account records at a time via the standard Merge interface." }
      },
      {
        id: "7-c",
        title: "Bulk-Updating a Picklist Value After a Business Process Change",
        tags: ["Data Loader", "Update", "Bulk Operations"],
        situation: "A company has renamed its sales stage 'Discovery Call' to 'Qualification' as part of a process realignment. There are 4,200 Opportunities with the old stage value that need to be updated immediately to match the new picklist value.",
        objective: "Export the affected records, update the values in Excel, and push the changes back to Salesforce with Data Loader's Update operation.",
        steps: [
          {
            task: "Add the New Picklist Value First",
            items: [
              "Go to Setup → Object Manager → Opportunity → Fields & Relationships → Stage",
              "If 'Qualification' doesn't already exist, click New and add it",
              "Update any active Sales Processes to include the new stage value",
              "Do NOT remove 'Discovery Call' yet — live records still reference it"
            ]
          },
          {
            task: "Export the Target Records",
            items: [
              "Open Data Loader → Export",
              "Object: Opportunity",
              "SOQL: SELECT Id, Name, StageName FROM Opportunity WHERE StageName = 'Discovery Call'",
              "Export to CSV — confirm the row count",
              "Save a backup copy of the original export"
            ]
          },
          {
            task: "Update and Re-Import",
            items: [
              "Open the exported CSV in Excel",
              "Replace all 'Discovery Call' values in StageName with 'Qualification'",
              "Keep the Id column exactly as exported — Data Loader uses this to match records",
              "Data Loader → Update → Opportunity → load the modified CSV",
              "Map Id → Id and StageName → StageName → run",
              "Review the error file — once all records are updated, deactivate the old 'Discovery Call' value"
            ]
          }
        ],
        tip: { type: "exam", text: "Data Loader Update requires Salesforce Record IDs. Data Loader Upsert can use either Salesforce IDs or a custom External ID field — making it ideal when your source data has its own identifier but not Salesforce IDs." }
      }
    ]
  },

  8: {
    name: "Declarative Automation",
    intro: "Automation reduces manual work and catches data quality issues early. These scenarios cover the most common admin automation challenges — from enforcing field rules to routing records automatically to running approval workflows.",
    scenarios: [
      {
        id: "8-a",
        title: "Preventing Backdated Opportunity Close Dates",
        tags: ["Validation Rules", "Formulas", "Data Quality"],
        situation: "Sales managers are finding that reps sometimes backdate Opportunity Close Dates on stale pipeline to make it look more current. This inflates aged pipeline metrics. A validation rule should block setting a Close Date more than 30 days in the past on any active Opportunity.",
        objective: "Write a validation rule that blocks saves when Close Date is more than 30 days ago, exempting already-closed Opportunities.",
        steps: [
          {
            task: "Define the Rule Logic",
            items: [
              "The rule should BLOCK the save (return TRUE) when ALL are true:",
              "1. Close Date is more than 30 days in the past",
              "2. The Opportunity is NOT already closed (not Closed Won or Closed Lost)"
            ]
          },
          {
            task: "Create the Validation Rule",
            items: [
              "Go to Setup → Object Manager → Opportunity → Validation Rules → New",
              "Rule Name: 'No_Backdated_Close_Date'",
              "Error Condition Formula:",
              "AND(",
              "  CloseDate < TODAY() - 30,",
              "  NOT(ISPICKVAL(StageName, 'Closed Won')),",
              "  NOT(ISPICKVAL(StageName, 'Closed Lost'))",
              ")",
              "Error Message: 'Close Date cannot be set more than 30 days in the past for active opportunities.'",
              "Error Location: Field → Close Date"
            ]
          },
          {
            task: "Test Before Activating in Production",
            items: [
              "Activate in sandbox first",
              "Test 1: Close Date = today minus 31 days, Stage = Prospecting → should be BLOCKED",
              "Test 2: Close Date = today minus 15 days, Stage = Prospecting → should be ALLOWED",
              "Test 3: Close Date = today minus 60 days, Stage = Closed Won → should be ALLOWED",
              "Review with sales ops before activating in Production"
            ]
          }
        ],
        tip: { type: "exam", text: "Validation rules block the save when the formula returns TRUE. To fire only on edits (not creates), add NOT(ISNEW()) as an AND condition. Always test edge cases — overly aggressive validation rules generate admin support tickets." }
      },
      {
        id: "8-b",
        title: "Auto-Routing Cases to Queues by Type and Keywords",
        tags: ["Case Assignment Rules", "Queues", "Routing"],
        situation: "A tech company's support team handles Billing, Technical, and Account Management cases. Cases arrive via web form and email, assigned to a generic inbox. Agents waste time manually triaging and reassigning cases. An assignment rule can eliminate this entirely.",
        objective: "Create a Case Assignment Rule with multiple entries that routes cases to the correct queue based on case Type and Subject keywords.",
        steps: [
          {
            task: "Verify Queues Are Created",
            items: [
              "Confirm three queues exist: 'Billing Support', 'Technical Support', 'Account Management'",
              "If not: Setup → Users → Queues → New (add Case as a supported object for each)",
              "Also create or identify a default fallback owner for unmatched cases"
            ]
          },
          {
            task: "Create the Assignment Rule",
            items: [
              "Go to Setup → Feature Settings → Service → Case Assignment Rules → New",
              "Rule Name: 'Product Line Routing'",
              "Save → click the rule name → click New under Rule Entries"
            ]
          },
          {
            task: "Add Rule Entries in Priority Order",
            items: [
              "Entry 1 (Order 1): Case Type EQUALS 'Billing' → Assign to: Billing Support queue",
              "Entry 2 (Order 2): Case Type EQUALS 'Technical' → Assign to: Technical Support queue",
              "Entry 3 (Order 3): Subject CONTAINS 'invoice' → Assign to: Billing Support queue",
              "Entry 4 (Order 4): Case Type EQUALS 'Account Management' → Assign to: Account Management queue",
              "Entry 5 (Order 5): No criteria (catch-all) → Assign to: default owner",
              "Save all entries — rules process top-down and stop at the first match"
            ]
          },
          {
            task: "Activate and Test",
            items: [
              "Click Activate — note that activating this rule deactivates any previously active rule",
              "Test: create a Case with Type = 'Billing' → verify it routes to Billing Support queue",
              "Test: create a Case with no Type but Subject = 'please send invoice' → verify keyword match fires",
              "Test: create a Case with no matching criteria → verify it goes to the default owner"
            ]
          }
        ],
        tip: { type: "exam", text: "Only ONE Assignment Rule can be active at a time per object. Each rule can have unlimited entries. Entries are evaluated top-to-bottom — the first match wins and subsequent entries are skipped." }
      },
      {
        id: "8-c",
        title: "Requiring Manager Approval on Large Discounts",
        tags: ["Approval Processes", "Opportunities", "Workflow"],
        situation: "The VP of Sales wants any Opportunity with a discount greater than 20% to require explicit manager approval before the rep can mark it Closed Won. Reps should be blocked from closing the deal without the approval being granted.",
        objective: "Build an Approval Process on Opportunity triggered by discount percentage, with a validation rule that enforces it.",
        steps: [
          {
            task: "Create the Approval Process",
            items: [
              "Go to Setup → Process Automation → Approval Processes → Select Opportunity → Create New",
              "Name: 'High Discount Approval', Entry Criteria: Discount_Percent__c GREATER THAN 20",
              "Approver: Automatically assign → Related User → Manager (routes to each rep's manager)",
              "Record Editability while pending: Administrator or current approver only"
            ]
          },
          {
            task: "Configure Approval and Rejection Actions",
            items: [
              "Approval Actions: Field Update → set Approval_Status__c to 'Approved'",
              "Approval Actions: Email Alert to notify the rep",
              "Rejection Actions: Field Update → set Approval_Status__c to 'Rejected'",
              "Rejection Actions: Email Alert to rep with rejection reason",
              "Final Approval: unlock the record so the rep can proceed to close"
            ]
          },
          {
            task: "Add a Validation Rule to Enforce Submission",
            items: [
              "Create a Validation Rule on Opportunity:",
              "Blocks Stage = 'Closed Won' when Discount > 20% AND Approval_Status__c is NOT 'Approved'",
              "Formula: AND(ISPICKVAL(StageName, 'Closed Won'), Discount_Percent__c > 20, NOT(ISPICKVAL(Approval_Status__c, 'Approved')))",
              "Error Message: 'Discounts over 20% require manager approval before closing this deal.'",
              "Activate both the approval process and the validation rule"
            ]
          }
        ],
        tip: { type: "practice", text: "Approval processes work best when paired with a validation rule that enforces the approved state. Without it, a rep could simply never submit for approval and close the deal anyway." }
      }
    ]
  },

  9: {
    name: "Flow",
    intro: "Flow is Salesforce's most powerful declarative automation tool. These scenarios walk through the most common real-world Flow patterns — from field updates to guided intake forms — using the right flow type for each job.",
    scenarios: [
      {
        id: "9-a",
        title: "Auto-Stamping a Date Field When a Stage Changes",
        tags: ["Record-Triggered Flow", "Before-Save", "Field Update"],
        situation: "When a rep moves an Opportunity to 'Proposal Sent' stage, the company needs today's date stamped in a custom 'Proposal Date' field for reporting. Reps consistently forget to fill this in manually, making the data unreliable.",
        objective: "Build a Before-Save Record-Triggered Flow that automatically populates Proposal_Date__c when Stage changes to 'Proposal Sent'.",
        steps: [
          {
            task: "Create the Flow",
            items: [
              "Go to Setup → Process Automation → Flows → New Flow",
              "Type: Record-Triggered Flow, Object: Opportunity",
              "Trigger: A record is updated",
              "Entry Conditions: StageName EQUALS 'Proposal Sent'",
              "Add a formula condition using ISCHANGED({!$Record.StageName}) to fire only when stage actually changes",
              "Optimize For: Fast Field Updates (Before-Save)"
            ]
          },
          {
            task: "Add an Assignment Element",
            items: [
              "On the canvas, click '+' → Assignment",
              "Label: 'Stamp Proposal Date'",
              "Variable: {!$Record.Proposal_Date__c}",
              "Operator: Equals",
              "Value: {!$Flow.CurrentDate}",
              "Connect the Start element to this Assignment"
            ]
          },
          {
            task: "Debug and Activate",
            items: [
              "Save As: 'Auto-Stamp Proposal Date'",
              "Click Debug → simulate a stage change to 'Proposal Sent'",
              "Verify the debug log shows Proposal_Date__c being set to today",
              "Click Activate",
              "Test in sandbox: change an Opportunity stage to Proposal Sent, save, confirm the date populates"
            ]
          }
        ],
        tip: { type: "exam", text: "Before-Save flows are the fastest and most efficient for updating fields on the triggering record. They run before the record writes to the database and don't consume DML limits. Use After-Save only when you need to create or update related records." }
      },
      {
        id: "9-b",
        title: "Creating a Follow-Up Task Automatically When a Case Closes",
        tags: ["Record-Triggered Flow", "After-Save", "Task Creation"],
        situation: "The support team's SLA policy requires a follow-up call to be scheduled 3 days after any Case is closed. Managers currently create these tasks manually, which is inconsistent. Every closed Case should automatically generate a follow-up task assigned to the Case owner.",
        objective: "Build an After-Save Record-Triggered Flow on Case that creates a Task due 3 days after closing.",
        steps: [
          {
            task: "Create the Flow",
            items: [
              "Setup → Process Automation → Flows → New Flow → Record-Triggered Flow",
              "Object: Case, Trigger: A record is updated",
              "Entry Conditions: Status EQUALS 'Closed' — add ISCHANGED(Status) condition so it only fires when status changes TO Closed",
              "Optimize For: Actions and Related Records (After-Save)"
            ]
          },
          {
            task: "Create a Date Formula Resource",
            items: [
              "In the Toolbox, click 'New Resource' → Formula",
              "API Name: formFollowUpDate, Data Type: Date",
              "Formula: {!$Flow.CurrentDate} + 3",
              "This calculates a date 3 days from today"
            ]
          },
          {
            task: "Add a Create Records Element",
            items: [
              "On the canvas, add 'Create Records' element",
              "Label: 'Create Follow-Up Task'",
              "Object: Task",
              "Subject: 'Follow-up call — ' & {!$Record.CaseNumber}",
              "ActivityDate: {!formFollowUpDate}",
              "OwnerId: {!$Record.OwnerId}",
              "WhatId: {!$Record.Id} (links task to the Case)",
              "Status: Not Started, Priority: Normal",
              "Save, Debug, and Activate"
            ]
          }
        ],
        tip: { type: "practice", text: "After-Save flows are required when creating related records like Tasks or child objects. Always use ISCHANGED() in your entry conditions to avoid the flow re-firing on every subsequent edit to the Case record." }
      },
      {
        id: "9-c",
        title: "Building a Guided Account Intake Screen Flow",
        tags: ["Screen Flow", "Guided UI", "Create Records"],
        situation: "Sales reps create new Accounts with missing industry data and inconsistent naming conventions. A guided intake flow with required field validation and multi-step screens would enforce data quality at creation time instead of requiring cleanup later.",
        objective: "Build a multi-step Screen Flow that collects account details and a primary contact, then creates both records in one guided experience.",
        steps: [
          {
            task: "Plan the Flow Structure",
            items: [
              "Setup → Process Automation → Flows → New Flow → Screen Flow",
              "Plan 3 screens: Screen 1 (Company Details), Screen 2 (Primary Contact), Screen 3 (Confirmation)"
            ]
          },
          {
            task: "Build Screen 1: Company Details",
            items: [
              "Add a Screen element — Label: 'Company Details'",
              "Add Text input: Company Name (mark Required)",
              "Add Picklist linked to Account.Industry picklist field",
              "Add Picklist: Account Type (Prospect, Customer, Partner)",
              "Add Number input: Employee Count (optional)"
            ]
          },
          {
            task: "Build Screen 2: Primary Contact",
            items: [
              "Add a second Screen element — Label: 'Primary Contact'",
              "Add Text inputs: First Name (required), Last Name (required), Email (required), Title",
              "Add Picklist: Contact Role (Economic Buyer, Champion, Technical Evaluator)"
            ]
          },
          {
            task: "Add Create Records Elements and Deploy",
            items: [
              "After Screen 2, add Create Records → Account — map all screen variables to Account fields",
              "Store the created Account ID in a Text variable",
              "Add Create Records → Contact — map contact screen variables + AccountId variable",
              "Add a final Screen with a success message showing the new Account name",
              "Activate the flow → add it as a Quick Action on the Account object page layout"
            ]
          }
        ],
        tip: { type: "practice", text: "Screen Flows need a clear success state so users know the flow completed. Add error handling with Fault connector paths on each Create Records element — redirect to an error screen with a descriptive message if the record creation fails." }
      },
      {
        id: "9-d",
        title: "Branching Lead Routing Logic with a Decision Element",
        tags: ["Decision Element", "Record-Triggered Flow", "Routing"],
        situation: "Marketing scores leads 0–100. Leads with score over 80 in the West region should go to the West Enterprise team. Leads with score over 80 in the East should go to the East Enterprise team. All other high-score leads go to a general review queue.",
        objective: "Build a Record-Triggered Flow with a Decision element that routes leads to different queues based on score and region combinations.",
        steps: [
          {
            task: "Create the Flow",
            items: [
              "Setup → Process Automation → Flows → New Flow → Record-Triggered Flow",
              "Object: Lead, Trigger: A record is created or updated",
              "Entry Conditions: Lead_Score__c GREATER THAN OR EQUAL TO 80",
              "Optimize For: Actions and Related Records (After-Save)"
            ]
          },
          {
            task: "Add the Decision Element",
            items: [
              "On canvas, add a Decision element",
              "Outcome 1: 'West Enterprise' — Conditions: State/Province IN [CA, OR, WA, NV] AND Lead_Score__c > 80",
              "Outcome 2: 'East Enterprise' — Conditions: State IN [NY, MA, PA, CT] AND Lead_Score__c > 80",
              "Default Outcome: 'Hot Lead Review' — catches all other high-score leads"
            ]
          },
          {
            task: "Add Update Records for Each Branch",
            items: [
              "West Enterprise branch: Update Records → set Lead OwnerId to West Enterprise Queue ID",
              "East Enterprise branch: Update Records → set Lead OwnerId to East Enterprise Queue ID",
              "Default branch: Update Records → set Lead OwnerId to Hot Lead Review Queue ID",
              "All branches connect to an End element"
            ]
          },
          {
            task: "Test Each Branch",
            items: [
              "Activate and use Flow Debug to test each combination",
              "Score 85 + State CA → should route to West Enterprise",
              "Score 85 + State NY → should route to East Enterprise",
              "Score 85 + State TX → should route to Hot Lead Review",
              "Score 70 + any state → flow should not fire (entry conditions not met)"
            ]
          }
        ],
        tip: { type: "exam", text: "Decision element outcomes are evaluated top-to-bottom — the first match is taken. The Default outcome catches everything that matches no defined condition. Always include a Default to prevent the flow from silently doing nothing." }
      }
    ]
  },

  10: {
    name: "Create New with Clicks",
    intro: "Building and deploying custom functionality is a core admin skill. These scenarios walk through creating custom objects for real business needs and safely moving that work from Sandbox to Production.",
    scenarios: [
      {
        id: "10-a",
        title: "Building a Vendor Management Custom Object",
        tags: ["Custom Objects", "Relationships", "Tabs"],
        situation: "A logistics company tracks relationships with freight vendors using spreadsheets. The procurement team wants vendor records in Salesforce so they can link vendors to Opportunities, log communication history, and run reports on contract values.",
        objective: "Create a custom Vendor object, add relevant fields, create a Lookup from Opportunity to Vendor, configure a tab, and set up profile permissions.",
        steps: [
          {
            task: "Create the Custom Object",
            items: [
              "Go to Setup → Object Manager → Create → Custom Object",
              "Label: 'Vendor', Plural Label: 'Vendors', Object Name: Vendor",
              "Record Name: Vendor Name (the primary text label field)",
              "Enable: Allow Reports, Allow Activities, Track Field History",
              "Deployment Status: Deployed → Save"
            ]
          },
          {
            task: "Add Fields to the Object",
            items: [
              "Setup → Object Manager → Vendor → Fields & Relationships → New",
              "Add: Vendor Type (Picklist: Freight, Customs, Warehousing, Last-Mile)",
              "Add: Contract Start Date (Date), Contract End Date (Date)",
              "Add: Annual Contract Value (Currency)",
              "Add: Primary Contact Email (Email)",
              "Add: Active (Checkbox, default = true)"
            ]
          },
          {
            task: "Create a Lookup from Opportunity to Vendor",
            items: [
              "Setup → Object Manager → Opportunity → Fields & Relationships → New",
              "Data Type: Lookup Relationship → Related To: Vendor",
              "Field Label: 'Primary Vendor'",
              "Complete FLS and add to Opportunity page layouts"
            ]
          },
          {
            task: "Create Tab, Add to App, and Set Permissions",
            items: [
              "Setup → User Interface → Tabs → New (Custom Object Tabs section)",
              "Object: Vendor, select a tab icon style → Save",
              "Setup → Apps → App Manager → Edit the relevant app → add Vendor tab to Navigation Items",
              "Setup → Users → Profiles → Procurement Manager → enable CRED on Vendor",
              "For general users: Read-only on Vendor",
              "Setup → Security → Sharing Settings → set Vendor OWD to Public Read-Only"
            ]
          }
        ],
        tip: { type: "practice", text: "Custom objects need the full post-creation checklist: profile permissions, page layouts, OWDs, tab, and app assignment. A custom object without profile permissions is invisible to every user even if the tab exists." }
      },
      {
        id: "10-b",
        title: "Deploying a Feature Release from Sandbox to Production",
        tags: ["Change Sets", "Deployment", "Sandbox to Production"],
        situation: "After two weeks of building and testing in a Developer Sandbox — a new custom object, custom fields on Opportunity, a validation rule, and a new Flow — the work has been approved for Production. It needs to be deployed cleanly, in the right order, with no disruption to live users.",
        objective: "Use Change Sets to deploy all components through the full deploy cycle: connection → outbound set → validate → deploy.",
        steps: [
          {
            task: "Enable the Deployment Connection in Production",
            items: [
              "Log into Production",
              "Setup → Environments → Deploy → Deployment Settings",
              "Find your sandbox in the list → Edit → check 'Allow Inbound Changes' → Save"
            ]
          },
          {
            task: "Build the Outbound Change Set in Sandbox",
            items: [
              "Log into the Sandbox",
              "Setup → Environments → Change Sets → Outbound Change Sets → New",
              "Name: 'Vendor Feature v1.0', add a description with release date",
              "Add Components in dependency order:",
              "1. Custom Object: Vendor, 2. Custom Fields (Vendor), 3. Custom Fields (Opportunity)",
              "4. Validation Rules, 5. Flow, 6. Custom Tab",
              "Click 'Add Dependent Metadata' to catch missing dependencies",
              "Click Upload → select Production as target"
            ]
          },
          {
            task: "Validate in Production",
            items: [
              "Log into Production → Setup → Environments → Change Sets → Inbound Change Sets",
              "Find the change set → click Validate",
              "Validation runs Apex tests and checks dependencies — review all results",
              "Fix any errors in sandbox, rebuild the change set, and re-upload before proceeding"
            ]
          },
          {
            task: "Deploy During a Low-Traffic Window",
            items: [
              "Once validated, schedule deployment for evenings or weekends",
              "In Production → Inbound Change Sets → Deploy",
              "Monitor progress and check for deployment errors",
              "After deployment: verify key components in Production Setup",
              "Check Setup → Security → View Setup Audit Trail to confirm changes",
              "Test with a production user in each affected profile before announcing the release"
            ]
          }
        ],
        tip: { type: "warn", text: "Change Sets OVERWRITE components — they do not merge. A profile change will replace ALL settings for that profile in Production. Change Sets also CANNOT delete metadata from the target org. Manual deletion in Production is required for removals." }
      }
    ]
  },

  11: {
    name: "Analytics",
    intro: "Reports and dashboards are how admins demonstrate Salesforce's value to the business. These scenarios walk through the most common analytics requests — from pipeline visibility to support SLA tracking — using all four report formats.",
    scenarios: [
      {
        id: "11-a",
        title: "Building a Sales Pipeline Report by Rep and Stage",
        tags: ["Summary Report", "Groupings", "Pipeline"],
        situation: "The VP of Sales wants a weekly report showing total pipeline value grouped first by Sales Rep and then by Stage. She wants subtotals at each grouping level and the ability to drill into individual Opportunities.",
        objective: "Create a Summary report on Opportunities with two row groupings (Rep, then Stage) and a sum of Amount at each level.",
        steps: [
          {
            task: "Create the Report",
            items: [
              "App Launcher → Reports → New Report",
              "Report Type: Opportunities → Start Report",
              "Toggle on 'Update Preview Automatically'"
            ]
          },
          {
            task: "Set Format and Groupings",
            items: [
              "In the Outline panel, under 'Group Rows', add first group: Opportunity Owner",
              "Add second group: Stage",
              "The format automatically switches to Summary when you add a row grouping"
            ]
          },
          {
            task: "Add Summaries and Filters",
            items: [
              "Click the Amount column → check 'Sum' to add subtotals at each grouping level",
              "In the Filters panel: Close Date = Current and Next FY",
              "Add: Stage NOT EQUAL TO Closed Won, Closed Lost (if you want active pipeline only)",
              "Keep: Opportunity Name, Close Date, Amount, Probability as visible columns"
            ]
          },
          {
            task: "Save and Share",
            items: [
              "Click Save → name: 'Pipeline by Rep and Stage'",
              "Save to a 'Sales Reports' folder",
              "Share the folder with the Sales Team public group",
              "Run the report and verify grouped structure and subtotals"
            ]
          }
        ],
        tip: { type: "exam", text: "Summary reports support up to 3 row groupings. They can be used as dashboard component data sources. Tabular reports cannot power dashboard components (with the exception of the Lightning Table widget)." }
      },
      {
        id: "11-b",
        title: "Analyzing Case Volume by Product Line and Priority",
        tags: ["Matrix Report", "Cases", "Cross-Analysis"],
        situation: "The Support Director needs to see how many cases were submitted across product lines (rows) and priority levels (columns) for the last quarter. This two-dimensional analysis is exactly what a Matrix report is designed for.",
        objective: "Create a Matrix report grouping Cases by Product Line (rows) and Priority (columns), showing record counts at each intersection.",
        steps: [
          {
            task: "Create the Matrix Report",
            items: [
              "Reports → New Report → Cases → Cases → Start Report",
              "In the Outline panel, under 'Group Rows': add Product_Line__c (or equivalent custom field)",
              "Under 'Group Columns': add Priority",
              "The format automatically switches to Matrix when both row and column groupings are present"
            ]
          },
          {
            task: "Add Filters and Conditional Highlighting",
            items: [
              "Filters: Closed Date = Last Quarter, Status EQUALS Closed",
              "Click the record count column → Conditional Formatting",
              "Set color thresholds meaningful to your org (e.g., red above 50, green below 20)"
            ]
          },
          {
            task: "Save and Add to Dashboard",
            items: [
              "Save to the 'Support Reports' folder",
              "Run and verify — hover any cell to see the count and drill to individual cases",
              "This report is eligible as a dashboard source — use it as a matrix chart in a Support dashboard"
            ]
          }
        ],
        tip: { type: "exam", text: "Matrix reports support up to 2 row groupings + 2 column groupings (4 total). They show the intersection of row and column values as a metric. Matrix reports CAN be used as dashboard data sources." }
      },
      {
        id: "11-c",
        title: "Building an Executive Dashboard with the Right Running User",
        tags: ["Dashboards", "Running User", "Dynamic Dashboards"],
        situation: "The CEO wants a live dashboard showing total pipeline by region, deals closing this month, and win rate YTD. The CEO should see all data across all reps. Regional Managers should each see only their own region. One dashboard design won't work for both — two strategies are needed.",
        objective: "Build an exec dashboard with a fixed Running User for full visibility, and a separate Dynamic Dashboard for Regional Managers showing personalized data.",
        steps: [
          {
            task: "Build Source Reports",
            items: [
              "Report 1: 'Pipeline by Region' — Summary, grouped by Region, sum of Amount, filter to open stages",
              "Report 2: 'Closing This Month' — filter Close Date = This Month, Stage not Closed",
              "Report 3: 'Win Rate YTD' — Opportunities with a summary formula: Closed Won / Total Closed * 100",
              "Save all to a shared folder accessible to dashboard creators"
            ]
          },
          {
            task: "Create the Executive Dashboard",
            items: [
              "App Launcher → Dashboards → New Dashboard → 'Executive Sales Overview'",
              "Add components using each source report: bar chart for pipeline, metric for closing this month, gauge for win rate",
              "Click 'View Dashboard As' → Run as specified user → select VP of Sales",
              "This means all viewers (including CEO) see data as if they have VP-level access",
              "Save"
            ]
          },
          {
            task: "Create a Dynamic Dashboard for Regional Managers",
            items: [
              "Create a separate dashboard: 'Regional Manager Overview'",
              "Use the same source reports",
              "Click 'View Dashboard As' → Run as logged-in user",
              "Each Regional Manager now sees only the pipeline data their record access allows",
              "Assign this dashboard to the Regional Manager role's home page"
            ]
          }
        ],
        tip: { type: "exam", text: "Running User = the data all dashboard viewers see. Dynamic Dashboard (Run as logged-in user) = each viewer sees their own data. When any viewer drills into a dashboard component's source report, they see what THEY have access to — not the Running User's data." }
      }
    ]
  }
};
