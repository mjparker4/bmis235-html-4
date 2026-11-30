/*
  Author: Matthew Parker
  GU username: mparker13
  Course: BMIS 235 - HTML-4
  File: notes.js, shared by the Flashcards, Fill-in-the-Blank, Scenario Practice, and Cheat Sheet pages.
  Reads notes (pasted or uploaded), finds the definitions and sentences in them,
  and keeps the notes saved in this browser so every page uses the same ones.
*/
(function () {
  var KEY = "bl-notes";  // new key, so the Business Law lesson replaces any old saved notes

  // The Business Law final lesson (Modules 19-23), written from the class slides,
  // with the textbook (Anderson's Business Law, chapters 41-44 and 47) for anything the slides only list.
  // "Term: meaning" lines become flashcards. {{answer|wrong|wrong|wrong}} lines become fill-in-the-blanks:
  // the first choice is the right answer, the other three are wrong, all written and checked by hand.
  var SAMPLE = [
    "# M19: Partnerships",
    "Partnership: an association of two or more persons to carry on as co-owners a business for profit",
    "Partnership by estoppel: when a person represents a non-partner as a member of the partnership, so the non-partner is treated as an ostensible partner with apparent authority",
    "Tenancy in partnership: the rule that partnership property belongs to the partnership, not to the individual partners",
    "Charging order: what a creditor of an individual partner must rely on, because the creditor can't reach partnership assets",
    "Dissolution: the event that starts the end of a partnership's existence",
    "Winding up: the process of settling a partnership's affairs after dissolution",
    "Termination: the event that marks the final end of a partnership",
    "Partnership and agency are both consensual and fiduciary, but partners are {{owners|agents|employees|creditors}} while agents are not.",
    "Partnerships are formed by {{agreement|filing with the state|a court decree|a stock subscription}}, express or implied, and a formal written agreement is generally not required.",
    "Minors and mental incompetents can't be partners because they lack {{capacity|capital|a license|authority}}.",
    "The strongest evidence that a partnership exists is the sharing of {{profits and losses|gross returns|skill and labor|a fixed payment}}.",
    "Partnership agreements can be express, implied, or based on {{estoppel|statute|custom|ratification}}.",
    "Partnership authority can be express, customary, or {{apparent|incidental|ratified|statutory}}.",
    "Creditors of an individual partner can't reach partnership assets and must rely on a {{charging order|derivative action|proxy|preemptive right}}.",
    "Suretyship, confession of judgment, and assignment for creditors are {{prohibited transactions|rights of partners|fiduciary duties|causes of dissolution}} for a partner.",
    "Partners owe one another fiduciary duties of loyalty, due care, good faith, and {{fair dealing|secrecy|seniority|profit sharing}}.",
    "Management, inspection of books, and a share of profits are {{rights of partners|prohibited transactions|fiduciary duties|causes of dissolution}}.",
    "A new partner's personal liability is generally limited to liabilities that arise {{after joining the partnership|before joining the partnership|during dissolution|from prohibited transactions}}.",
    "Dissolution is an event, winding up is a {{process|filing|vote|lawsuit}}, and termination is an event.",
    "Death, bankruptcy, illegality, and war cause dissolution by {{law|act of the partners|decree of court|agreement}}.",
    "Insanity, misconduct, and lack of success can lead to dissolution by {{decree of court|law|act of the partners|agreement}}.",
    "When a partnership's assets are distributed, {{firm creditors|partners' capital contributions|partners' advances|the partners pro rata}} are paid first.",
    "After creditors, advances, and capital contributions are paid, remaining assets go to the partners {{pro rata|by seniority|to the managing partner only|to the state}}.",
    "",
    "# M20: Limited Partnerships, LLCs, and LLPs",
    "Limited partnership: a partnership formed by two or more persons that must include one or more general partners and one or more limited partners",
    "General partner: a partner with unlimited personal liability for all of the limited partnership's debts",
    "Limited partner: a partner who generally isn't liable beyond their contribution to the limited partnership",
    "Limited liability company (LLC): a hybrid business organization that's taxed like a partnership but gives its owners limited personal liability, like a corporation",
    "Articles of organization: the document filed with the Secretary of State to form an LLC",
    "Operating agreement: the document that, along with a state enabling statute, governs an LLC",
    "Derivative action: a lawsuit an owner brings on behalf of the business, which limited partners and LLC members can both bring",
    "A limited partnership is formed by filing a {{Certificate of Limited Partnership|set of articles of organization|set of articles of incorporation|set of bylaws}} with the state.",
    "Every limited partnership must have at least one {{general partner|officer|director|outside manager}}.",
    "General partners in a limited partnership have {{unlimited|limited|no|partial}} personal liability for its debts.",
    "A partner's contribution to a limited partnership can be cash, property, or {{services|voting rights|dividends|a charging order}}.",
    "Limited partnership interests are generally assignable and can be subject to a creditor's {{charging order|derivative action|proxy|preemptive right}}.",
    "LLCs did not exist at common law and are created by {{statute|court decisions|custom|the Secretary of State's discretion}}.",
    "An LLC is formed by filing {{articles of organization|a certificate of limited partnership|articles of incorporation|bylaws}} with the Secretary of State.",
    "An LLC is taxed like a {{partnership|corporation|nonprofit|trust}} unless its members vote otherwise.",
    "LLC members may transfer dividend rights, but not {{management rights|dividend rights|their share of profits|their right to distributions}}.",
    "An LLC can be member-managed or managed by {{outside managers|the Secretary of State|its creditors|its limited partners}}.",
    "An operating member of an LLC owes {{fiduciary duties|no duties|duties only to creditors|duties only to the state}} back to the LLC.",
    "",
    "# M21: Corporate Formation",
    "Corporation: a legal entity created under legislative authorization, a non-natural person with a legal identity and rights separate from its shareholders",
    "Articles of incorporation: the document filed with the Secretary of State, with a filing fee, to form a corporation",
    "De jure corporation: a corporation that followed the incorporation procedure, so it has a legal right to exist",
    "De facto corporation: a corporation with a defect too big to ignore, but enough good-faith compliance that it's still recognized as a corporation",
    "Corporation by estoppel: when a party that dealt with a business as a corporation can't deny that the corporation exists",
    "Shareholders: the owners of a corporation",
    "Directors: the policy-level managers of a corporation, who are fiduciaries",
    "Officers: the managers of a corporation, who are agents and fiduciaries",
    "Close corporation: a closely held corporation, often run by the same few people as owners, officers, and directors",
    "S corporation: a corporation with one class of voting common stock and 100 or fewer shareholders that elects to be taxed as a partnership",
    "Ultra vires: when a corporation acts beyond its powers, which lawsuits can be brought to stop",
    "Treasury stock: stock a corporation has bought back",
    "Merger: one corporation absorbs another and takes on its debts",
    "Consolidation: two or more corporations stop existing and combine into a new corporation, which takes on their debts",
    "Asset sale: one corporation buys assets from another without taking on the seller's debts",
    "A corporation is formed by filing {{articles of incorporation|articles of organization|a certificate of limited partnership|an operating agreement}} with the Secretary of State and paying a filing fee.",
    "Based on how well it followed the filing requirements, a corporation may be de jure, de facto, or a corporation by {{estoppel|ratification|merger|consent}}.",
    "Directors are {{policy-level|day-to-day|part-time|honorary}} managers and fiduciaries.",
    "A business corporation is private, but it's sometimes called \"public\" when its stock is {{publicly traded|owned by the government|tax-exempt|held by one family}}.",
    "In the class examples, the City of Spokane is a {{public|quasi-public|private|nonprofit}} corporation.",
    "In the class examples, Avista, a utility, is a {{quasi-public|public|private|professional}} corporation.",
    "Wildrose is incorporated in Washington, so it's a {{foreign|domestic|public|quasi-public}} corporation in Texas.",
    "An S corporation can have {{100|35|500|unlimited}} or fewer shareholders.",
    "An S corporation elects to be taxed as a partnership, so the result is no {{double taxation|limited liability|perpetual life|corporate seal}}.",
    "A nonprofit corporation like the Red Cross is also called {{eleemosynary|quasi-public|ultra vires|de facto}}.",
    "When a corporation acts beyond its powers, it's said to be acting {{ultra vires|de jure|by estoppel|in good faith}}.",
    "Stock that a corporation buys back is called {{treasury stock|preferred stock|common stock|a bond}}.",
    "A corporation can end by voluntary dissolution, a lapse of time, or {{judicial dissolution|issuing preferred stock|a proxy vote|buying treasury stock}}.",
    "In an asset sale, the buying corporation {{does not take on|takes on|must pay half of|becomes a guarantor of}} the seller's debts.",
    "",
    "# M22: Stock and Shareholder Rights",
    "Common stock: stock that votes, receives dividends if declared, and participates in the distribution of capital",
    "Preferred stock: a class of stock with a preference over common stock, usually in dividends or liquidation rights",
    "Cumulative preferred stock: preferred stock whose unpaid dividends from years when they could have been declared carry over to later years",
    "Par value: a minimum acquisition price for stock, an archaic concept eliminated by the Revised Model Business Corporation Act",
    "Book value: a company's net worth (assets minus liabilities) divided by its shares outstanding",
    "Market value: the price of a stock on a stock exchange",
    "Proxy: a single-use written agreement to have someone else vote your stock",
    "Voting trust: a written agreement to have someone else vote your stock that can last for many years",
    "Straight voting: each share votes for each director's seat, so the majority can elect the whole board",
    "Cumulative voting: shareholders can pool their votes so the minority gets some representation on the board",
    "Preemptive right: a shareholder's right to buy newly issued shares to keep the same ownership percentage",
    "Derivative suit: a lawsuit a shareholder brings to enforce a right the corporation itself failed to enforce",
    "Piercing the corporate veil: ignoring the corporate entity and holding the shareholders liable",
    "Common stock shareholders can vote, receive dividends {{if declared|every quarter|before creditors|set by law}}, and inspect the books at reasonable times and places.",
    "Preferred stock usually has a preference over common stock in {{dividends|voting|electing directors|management}} or liquidation rights.",
    "Par value is an archaic concept eliminated by the {{RMBCA~Revised Model Business Corporation Act~RMBCC|UCC|Securities Act of 1933|Statute of Frauds}}.",
    "A company with $1,000,000 in assets, $300,000 in liabilities, and 10,000 shares outstanding has a book value of {{$70~70|$100|$130|$30}} per share.",
    "Corporate debt goes by a variety of names, like bonds, notes, bills, or {{debentures|dividends|proxies|subscriptions}}.",
    "Stock is acquired through a stock subscription agreement or the {{transfer of existing shares|declaration of dividends|filing of articles|exercise of a proxy}}.",
    "A stock subscription agreement must be in writing because of the {{Statute of Frauds|parol evidence rule|business judgment rule|preemptive right}}.",
    "A proxy is single-use, while a {{voting trust|stock subscription|charging order|bond indenture}} may last for many years.",
    "Restrictions on the sale of stock must be noted on the {{face of the stock certificate|corporate minute book only|articles of organization|shareholder's tax return}}.",
    "{{Cumulative~cumulative voting|Straight|Proxy|Preemptive}} voting lets shareholders pool their votes so the minority gets some representation.",
    "The two types of lawsuits available to shareholders are minority shareholder suits and {{derivative suits|class-action dissolutions|ultra vires suits|charging orders}}.",
    "Typical reasons to pierce the corporate veil include the alter ego theory, abuse of the corporate form, and insufficient {{capitalization~corporate capitalization|dividends|voting rights|board meetings}}.",
    "Other exceptions to limited liability include wage claims, unpaid stock subscriptions, and unauthorized {{dividends|proxies|bonds|mergers}}.",
    "",
    "# M23: Corporate Management",
    "Quorum: the number of shareholders needed to conduct a valid meeting",
    "Board of directors: the group with oversight and policy-level authority over a corporation, who are fiduciaries and hire and supervise the officers",
    "Business judgment rule: the rule that protects directors from personal liability for their negligent acts or omissions in exercising corporate governance",
    "Responsible officer doctrine: the rule that corporate officers can be held criminally liable under some statutes when they fail to follow the right regulations",
    "Shareholders vote on ordinary matters, like electing directors, and {{extraordinary~extraordinary matters|emergency|daily|routine}} matters, like a merger or filing for bankruptcy.",
    "Directors hire and supervise the {{officers|shareholders|incorporators|promoters}}.",
    "The qualifications of directors are set by statute, the articles of incorporation, or the {{bylaws|operating agreement|certificate of limited partnership|stock certificate}}.",
    "Actions against directors are normally based on a violation of {{fiduciary duties|the Statute of Frauds|preemptive rights|the quorum rule}}.",
    "Officers handle the {{day-to-day~day to day|policy-level|long-term|ceremonial}} management of the corporation and report to the board of directors.",
    "Officers are fiduciaries and {{agents|owners|incorporators|limited partners}} of the corporation.",
    "Directors and officers are generally not liable to third persons, except for personal tortious actions, fraud, and violations of the {{Securities Act of 1933|Statute of Frauds|parol evidence rule|UCC}}."
  ].join("\n");

  // Scenario practice: exam-style fact patterns, with more facts than you need and wrong answers that sound right.
  // Rewritten to be more complex after classmate feedback (James). The first choice is the right answer,
  // and every scenario follows a rule from the class slides, with the textbook for details, named in "why".
  var SCENARIOS = [
    { module: "M19: Partnerships", situation: "Ana and Ben open a food truck. They never sign anything, but they make every big decision together, split what's left at the end of each month, and both chip in cash when a month loses money. Their friend Cal works weekends for a flat $15 an hour and sometimes suggests menu items. A supplier goes unpaid and sues all three as partners.",
      question: "Who are partners?",
      choices: ["Ana and Ben, because of how they share control, profits, and losses.",
                "All three, because Cal contributes skill and labor.",
                "No one, because there's no written partnership agreement.",
                "Ana and Ben, but only if they filed with the state."],
      why: "A partnership can be formed by an implied agreement, with no writing required. Ana and Ben share control and profits and losses, the strongest evidence of a partnership. Cal's fixed payment and contribution of labor aren't evidence of one." },
    { module: "M19: Partnerships", situation: "Dee owns a building, and Eli runs a cafe in it. Instead of rent, Dee gets 8% of the cafe's gross sales every month. Dee has no say in how the cafe is run and never shares in its losses. When the cafe can't pay a vendor, the vendor claims Dee is Eli's partner.",
      question: "Is Dee Eli's partner?",
      choices: ["No. Sharing gross returns isn't evidence of a partnership.",
                "Yes. Getting a regular share of the business's income makes her a partner.",
                "Yes. A percentage of sales is the same as a share of profits.",
                "Only if she signs a written partnership agreement."],
      why: "Sharing gross returns is not evidence of a partnership. The strongest evidence is control and sharing profits and losses, and Dee has neither." },
    { module: "M19: Partnerships", situation: "At a trade show, Ed introduces his friend Fay to a supplier as \"my partner,\" and Fay goes along with it, even though she has no ownership in Ed's business. Relying on that, the supplier sells Ed's business $8,000 of equipment on credit. Ed's business fails and can't pay.",
      question: "What's Fay's position?",
      choices: ["She can be treated as a partner by estoppel, since the supplier relied on it.",
                "She isn't liable, because she never agreed to form a partnership with Ed and owns nothing.",
                "She isn't liable, because she never shared in the business's profits.",
                "She's liable only as a limited partner, up to what she contributed, which is nothing."],
      why: "If a person represents a non-partner as a member of the partnership, that creates a partnership by estoppel. The textbook adds that it applies when the person consents to being represented as a partner and someone reasonably relies on it." },
    { module: "M19: Partnerships", situation: "Gina, Hank, and Ivy own a landscaping partnership. Gina owes $15,000 on a personal loan she took out for a vacation. The lender wins a judgment against her and wants to either take the partnership's truck or collect Gina's share of the partnership's profits.",
      question: "What can the lender do?",
      choices: ["Get a charging order against Gina's interest to collect her share of profits, but not take the truck.",
                "Take the truck, because Gina is one of its co-owners.",
                "Take a one-third interest in the truck, matching Gina's share.",
                "Nothing. A partner's personal debts can never be collected through the partnership."],
      why: "Partnership property belongs to the partnership, not to individual partners. A creditor of an individual partner can't reach partnership assets and must rely on a charging order." },
    { module: "M19: Partnerships", situation: "Jill joins an existing partnership on June 1 and contributes $20,000. In August, two partnership loans go into default: one the partnership took out in January, and one it took out in July. The lenders sue Jill personally for both.",
      question: "What's Jill personally liable for?",
      choices: ["Generally the July loan, but not the January loan.",
                "Both loans, since every partner is personally liable for every partnership debt.",
                "Neither loan, because she wasn't a partner when the partnership was formed.",
                "Only the January loan, since older debts are paid first."],
      why: "A new partner's personal liability is generally limited to liabilities arising after joining the partnership. The January loan arose before Jill joined, and the July loan arose after." },
    { module: "M19: Partnerships", situation: "In one year, a partnership faces three events: (1) under their agreement, the partners expel a partner; (2) a new law makes the partnership's main business illegal; (3) a partner asks a court to end the partnership because it keeps losing money.",
      question: "What type of dissolution is each event?",
      choices: ["(1) Act of the partners, (2) by law, (3) decree of court.",
                "(1) Decree of court, (2) by law, (3) act of the partners.",
                "(1) Act of the partners, (2) decree of court, (3) by law.",
                "All three are dissolution by law."],
      why: "Dissolution by act of the partners includes agreement, withdrawal, and expulsion. Dissolution by law includes illegality, death, bankruptcy, and war. Dissolution by decree of court includes insanity, incapacity, misconduct, impracticability, and lack of success." },
    { module: "M19: Partnerships", situation: "Ned and Ola's partnership is winding up with $120,000 in cash. It owes firm creditors $50,000. Ned also lent the partnership $10,000. Each partner contributed $20,000 of capital, and they share equally.",
      question: "How much does Ola receive?",
      choices: ["$30,000", "$35,000", "$20,000", "$60,000"],
      why: "The priority of distribution is firm creditors ($50,000, leaving $70,000), then partners' advances (Ned's $10,000, leaving $60,000), then contributions of capital ($20,000 each, leaving $20,000), then the rest pro rata ($10,000 each). Ola gets $20,000 + $10,000 = $30,000." },

    { module: "M20: Limited Partnerships, LLCs, and LLPs", situation: "An apartment project is run as a limited partnership. Its general partner is a corporation, and Quinn and Rae are limited partners who each contributed $50,000 and take no part in running it. The project collapses, owing $900,000 more than its assets.",
      question: "Who is personally liable for the $900,000 shortfall?",
      choices: ["Only the general partner, even though it's a corporation.",
                "All three equally, $300,000 each, since they're all partners.",
                "Quinn and Rae, split between them, since they put up the money.",
                "No one, because a limited partnership works like a corporation."],
      why: "General partners have personal liability for all limited partnership debts. Limited partners are generally not liable beyond their contributions." },
    { module: "M20: Limited Partnerships, LLCs, and LLPs", situation: "Three friends are starting a business together. They want three things: no personal liability for the business's debts, profits taxed only once, and the option to hire an outside manager while they stay passive owners.",
      question: "Which form fits all three goals?",
      choices: ["An LLC, with outside managers.",
                "A general partnership.",
                "A limited partnership with all three as limited partners.",
                "A regular C corporation with a hired CEO."],
      why: "An LLC gives limited liability, is taxed like a partnership with no double taxation, and can be managed by outside managers. A limited partnership must have at least one general partner with unlimited liability, and a C corporation is taxed twice." },
    { module: "M20: Limited Partnerships, LLCs, and LLPs", situation: "Sam, a member of a member-managed LLC, sells his entire interest to Tia. At the next members' meeting, Tia tries to vote on hiring a new employee. She also expects Sam's share of this year's profits.",
      question: "What did Tia get?",
      choices: ["The right to Sam's share of profits, but not the right to vote on management.",
                "Both the profits and the right to vote, since she bought his entire interest.",
                "The right to vote, but not the profits.",
                "Nothing, because LLC interests can't be transferred."],
      why: "LLC members may transfer dividend rights, but not management rights." },
    { module: "M20: Limited Partnerships, LLCs, and LLPs", situation: "Uma, one of three members of an LLC, dies. The other two members want to keep running the business. Uma's son says the LLC has to end now that his mother has died.",
      question: "Who's right?",
      choices: ["The remaining members, if they elect to continue the LLC.",
                "Uma's son. An LLC always ends when any member dies, no matter what the others want.",
                "Neither. Uma's son automatically becomes a managing member.",
                "Neither. An LLC has perpetual life like a corporation, so a member's death doesn't matter."],
      why: "LLCs, like partnerships, dissolve on the death, resignation, or bankruptcy of a member, unless the remaining members elect to continue the LLC's operations." },
    { module: "M20: Limited Partnerships, LLCs, and LLPs", situation: "Vic is a limited partner. He learns that the general partner sold the limited partnership's land to the general partner's own company for far below market value. The limited partnership itself does nothing about it.",
      question: "What can Vic do?",
      choices: ["Bring a derivative action on behalf of the limited partnership.",
                "Nothing, because limited partners have no say in the business.",
                "Get a charging order against the general partner.",
                "Take over as general partner, since the general partner breached a duty."],
      why: "Limited partners have the right to bring derivative actions." },

    { module: "M21: Corporate Formation", situation: "The founders of Lakeside Tools mail articles of incorporation to the Secretary of State in good faith. The state rejects them for a missing signature, but the founders never notice. For a year, they run the business as a corporation, issuing stock and signing contracts in the corporation's name.",
      question: "What's the best description of Lakeside Tools?",
      choices: ["A de facto corporation.", "A de jure corporation.", "A corporation by estoppel.", "A close corporation that's automatically valid."],
      why: "It isn't de jure, because the incorporation procedure wasn't completed. The textbook's traditional elements of a de facto corporation fit: a law it could have incorporated under, a good-faith, genuine attempt to comply, and use of corporate powers." },
    { module: "M21: Corporate Formation", situation: "For two years, a supplier signs contracts with \"Zed Supply, Inc.\" and always deals with it as a corporation. It turns out Zed's owners never filed anything at all. When Zed can't pay, the supplier sues the owners personally, arguing that no corporation ever existed.",
      question: "What argument can the owners make?",
      choices: ["Corporation by estoppel, because the supplier treated Zed as a corporation.",
                "Zed is a de jure corporation, because it always used \"Inc.\" in its name.",
                "Zed is a de facto corporation, because it acted like one for two years.",
                "The business judgment rule protects Zed's owners."],
      why: "It isn't de facto, since there was no attempt to incorporate. When a party has dealt with a business as though it were a corporation, it may be estopped from denying that the corporation existed." },
    { module: "M21: Corporate Formation", situation: "Three deals happen in one year: (1) A and B combine, both stop existing, and a new company, C, is formed. (2) D absorbs E, and only D continues. (3) F buys G's warehouse and trucks, and G keeps operating.",
      question: "In which deals does the new or surviving company generally take on the other company's debts?",
      choices: ["(1) and (2), but not the purchase in (3).", "All three, since each company gains the other's property.", "Only (3), since F paid for what it got.", "None of them. Debts stay with the old company."],
      why: "Deal 1 is a consolidation and deal 2 is a merger, and both carry the debts over. Deal 3 is an asset sale, where the buyer gets the assets without the seller's debts." },
    { module: "M21: Corporate Formation", situation: "A family corporation has 140 shareholders, all holding one class of voting common stock. To avoid double taxation, it wants to make an S election.",
      question: "Can it?",
      choices: ["No. An S corporation must have 100 or fewer shareholders.",
                "Yes, because it has only one class of voting common stock.",
                "Yes. Any closely held corporation can make an S election.",
                "Yes, if it issues a class of preferred stock."],
      why: "An S corporation needs one class of voting common stock and 100 or fewer shareholders, among other restrictions. With 140 shareholders, it doesn't qualify." },
    { module: "M21: Corporate Formation", situation: "A corporation's articles limit its business to running restaurants. The board votes to buy a casino. A shareholder learns about it before the purchase closes.",
      question: "What's the best description, and what can the shareholder do?",
      choices: ["The corporation is acting ultra vires, and a lawsuit can be brought to stop it.",
                "Nothing. The business judgment rule protects every board decision.",
                "Nothing until the casino loses money, and then sue for damages.",
                "Get a charging order against the corporation's restaurants."],
      why: "When a corporation acts beyond its powers, it's acting ultra vires, and lawsuits can be brought to stop the activity. The business judgment rule protects directors from liability for negligent decisions, not the corporation from acting beyond its powers." },
    { module: "M21: Corporate Formation", situation: "Use the examples from class: the City of Spokane, Tesla, Wildrose, and Avista.",
      question: "How is each one classified?",
      choices: ["Public, private publicly traded, private, and quasi-public.",
                "Quasi-public, public, private, and private publicly traded.",
                "Public, private, quasi-public, and private publicly traded.",
                "All four are private corporations."],
      why: "In class: the City of Spokane is public, Tesla is private publicly traded, Wildrose is private, and Avista is quasi-public." },
    { module: "M21: Corporate Formation", situation: "Wildrose is incorporated in Washington. Don and Sherie own it and are also its only officers and directors. Wildrose opens an office in Texas.",
      question: "In Texas, what is Wildrose?",
      choices: ["A foreign, close corporation.", "A domestic, close corporation.", "A foreign, public corporation.", "A domestic, quasi-public corporation."],
      why: "A corporation is domestic only in its state of incorporation and foreign everywhere else. With the same few people as owners, officers, and directors, Wildrose is a close (closely held) corporation." },

    { module: "M22: Stock and Shareholder Rights", situation: "A corporation has $2,400,000 in assets, $900,000 in liabilities, and 30,000 shares outstanding. Its stock trades on an exchange at $62 a share.",
      question: "Which is true?",
      choices: ["Its book value is $50 per share, and its market value is $62.",
                "Its book value is $80 per share, and its market value is $62.",
                "Its book value is $62 per share, and its market value is $50.",
                "Its book value is $30 per share, and its market value is $62."],
      why: "Book value is net worth divided by shares outstanding: ($2,400,000 - $900,000) / 30,000 = $50. Market value is the exchange price, $62." },
    { module: "M22: Stock and Shareholder Rights", situation: "A corporation has 5,000 shares, and Ana owns 1,000 of them. It issues 2,500 new shares, and Ana has preemptive rights.",
      question: "How many new shares can Ana buy, and what does she own if she buys them all?",
      choices: ["500 shares, keeping her at 20%.", "2,500 shares, raising her to 47%.", "1,000 shares, keeping her at 20%.", "500 shares, raising her to 30%."],
      why: "Preemptive rights let a shareholder buy enough new shares to keep the same ownership percentage. Ana owns 20%, and 20% of 2,500 is 500, giving her 1,500 of 7,500 shares, still 20%." },
    { module: "M22: Stock and Shareholder Rights", situation: "A corporation is electing 3 directors. The majority group owns 600 shares and the minority group owns 400, and each group votes together.",
      question: "What happens under straight voting compared to cumulative voting?",
      choices: ["Straight: the majority elects all 3. Cumulative: the minority can elect at least 1.",
                "The minority elects no one either way.",
                "Straight: the minority elects 1. Cumulative: the minority elects 2.",
                "The result is the same either way, because the majority always controls the board."],
      why: "Under straight voting, the majority's 600 votes beat the minority's 400 for every seat. Under cumulative voting, shareholders can pool their votes. If the minority puts all 1,200 of its votes (400 shares × 3 seats) on one candidate, the majority's 1,800 votes can't push three other candidates above 1,200 each, so the minority gets a seat and a voice." },
    { module: "M22: Stock and Shareholder Rights", situation: "Owen forms Owen's Demolition, Inc. with $1,000 for a high-risk demolition business. He pays his home mortgage from the corporate account and never holds meetings. When a wall collapses onto a neighbor's house, the corporation has $800 in the bank.",
      question: "Can the neighbor reach Owen personally?",
      choices: ["Likely yes, by piercing the corporate veil.",
                "No. Limited liability means shareholders are never personally liable for corporate debts.",
                "Only if Owen is convicted of a crime for the collapse.",
                "Only up to the $1,000 Owen originally invested."],
      why: "Piercing the corporate veil means ignoring the corporate entity and holding the shareholders liable. The typical reasons are the alter ego theory, abuse of the corporate form, and insufficient capitalization, and all three are here." },
    { module: "M22: Stock and Shareholder Rights", situation: "Pia signed a stock subscription agreement to buy 1,000 shares for $10,000, and she has paid $4,000 so far. The corporation goes broke owing its creditors $200,000.",
      question: "What can Pia be personally liable for?",
      choices: ["The $6,000 still unpaid on her subscription.",
                "Her share of the full $200,000.",
                "Nothing, because shareholders have limited liability.",
                "Nothing, and she gets her $4,000 back first."],
      why: "Unpaid stock subscriptions are one of the exceptions to limited liability, along with wage claims and unauthorized dividends." },
    { module: "M22: Stock and Shareholder Rights", situation: "Quinn wants his cousin to vote his shares at every meeting for the next ten years. He also orally told his neighbor she could vote his shares at next week's meeting.",
      question: "What fits the ten years, and does the oral promise work?",
      choices: ["A voting trust. The oral promise doesn't work.",
                "A proxy, and the oral promise works.",
                "A voting trust, and the oral promise works.",
                "A proxy, and the oral promise doesn't work."],
      why: "Agreements to have someone else vote your stock must be in writing. A proxy is single use, while a voting trust may last for many years." },
    { module: "M22: Stock and Shareholder Rights", situation: "A director quietly takes a business opportunity that belonged to the corporation, costing it $2 million. The board does nothing, so a shareholder sues the director.",
      question: "What kind of suit is this, and where does any money recovered go?",
      choices: ["A shareholder derivative suit. The money goes to the corporation.",
                "A derivative suit. The money goes to the shareholder who sued.",
                "A minority shareholder suit. The money is split among all shareholders.",
                "An ultra vires suit. The money goes to the corporation's creditors."],
      why: "In a derivative suit, a shareholder enforces a right the corporation failed to enforce, and any recovery is paid into the corporate treasury." },

    { module: "M23: Corporate Management", situation: "After reviewing market research in good faith, a board approves a new product, and it flops, losing $40 million. Separately, one director secretly owned the supplier that the corporation overpaid for parts. Shareholders sue over both.",
      question: "Which claim is the business judgment rule likely to protect against?",
      choices: ["The product flop, but not the secret supplier deal.",
                "Both, because both were board decisions.",
                "The secret supplier deal, but not the product flop.",
                "Neither, because the corporation lost money both times."],
      why: "The business judgment rule protects directors from personal liability for negligent acts or omissions in corporate governance, like Coke in the '80s. Directors are still fiduciaries, and the secret supplier deal is a breach of fiduciary duty, which is what actions against directors are normally based on." },
    { module: "M23: Corporate Management", situation: "A corporation's bylaws require a majority of its shares to be present for a quorum. At the meeting, holders of 40% of the shares show up, and every one of them votes to approve a merger.",
      question: "Is the merger approved?",
      choices: ["No, because without a quorum it isn't a valid meeting.",
                "Yes, because every shareholder present voted for it.",
                "Yes, because mergers are decided by the board, not shareholders.",
                "Yes, but only for ordinary matters, which a merger counts as."],
      why: "A quorum is the number of shareholders necessary to conduct a valid meeting. Shareholders vote on extraordinary matters like mergers, consolidations, and bankruptcy." },
    { module: "M23: Corporate Management", situation: "An officer of a corporation does three things: (1) signs a supply contract for the corporation, which the corporation later breaches; (2) punches a delivery driver during an argument at work; (3) lies about the company's finances to get a supplier to extend credit.",
      question: "For which is the officer personally liable to the third person?",
      choices: ["(2) and (3), but not (1).", "All three.", "Only (1).", "None. Officers are never liable to third persons."],
      why: "Directors and officers are generally not liable to third persons. The exceptions are personal tortious actions (2), fraud (3), and violations of the Securities Act of 1933." },
    { module: "M23: Corporate Management", situation: "A corporation's environmental compliance officer knows its plant is dumping waste in violation of federal regulations and does nothing. When charged, she argues that only the corporation can be prosecuted, and that the business judgment rule protects her.",
      question: "Is she right?",
      choices: ["No, because of the responsible officer doctrine.",
                "Yes. Only the corporation can be charged with a crime.",
                "Yes. The business judgment rule protects every officer and director.",
                "Only if a shareholder first brings a derivative suit against her."],
      why: "Under the responsible officer doctrine, corporate officers can be held criminally liable under some federal and state statutes when they fail to follow appropriate regulations. The business judgment rule protects directors from liability for negligent governance decisions." },
    { module: "M23: Corporate Management", situation: "Ray, the corporation's CFO, signs a deal with a bank to refinance the company's debt. Later, the board of directors adopts a five-year plan to expand overseas and fires the head of sales.",
      question: "Which describes their roles?",
      choices: ["Ray handles day-to-day management, and the board sets policy.",
                "Ray sets policy, and the board handles day-to-day management.",
                "Ray needed a shareholder vote first, since refinancing is extraordinary.",
                "The board members are the corporation's agents, and the officers are its owners."],
      why: "Officers are responsible for day-to-day management, are fiduciaries and agents, and report to the board. The board has oversight and policy-level authority, and hires and supervises officers." }
  ];

  var NO_TERM_START = ["when", "if", "because", "since", "while", "to", "in", "on", "for", "after", "before", "so", "and", "but", "or",
    "with", "as", "at", "by", "from", "it", "this", "that", "these", "those", "they", "there", "he", "she", "we", "you", "i", "one", "each", "every", "some"];

  function norm(s) { return s.toLowerCase().replace(/[`"'“”‘’]/g, "").replace(/[.,;:!?]+$/, "").replace(/\s+/g, " ").trim(); }

  function cleanLine(line) {
    return line
      .replace(/^\s*(#{1,6}\s+|[-*•●◦–>]+\s+|\d+[.)]\s+|[a-z][.)]\s+)/i, "")
      .replace(/\*\*|__/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function goodTerm(t) {
    t = t.trim();
    if (!t || t.length > 50) return false;
    var first = t.split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g, "");
    if (NO_TERM_START.indexOf(first) !== -1) return false;
    if (/[.!?]$/.test(t)) return false;
    if (t.split(/\s+/).length > 6) return false;
    if (/^https?$/i.test(t)) return false;
    return true;
  }
  function tidyTerm(t) { return t.trim().replace(/^(the|a|an)\s+/i, "").replace(/^["'`]|["'`]$/g, ""); }
  function dedupe(defs) {
    var seen = {};
    return defs.filter(function (d) { var k = norm(d.term); if (seen[k]) return false; seen[k] = true; return true; });
  }

  // {{answer|wrong|wrong}} -> just the answer, for showing the sentence normally
  var BLANK = /\{\{([^|}]+)((?:\|[^|}]+)*)\}\}/;
  function plain(s) { return s.replace(/\{\{([^|}]+)(?:\|[^|}]+)*\}\}/g, function (m, a) { return a.split("~")[0]; }); }

  // finds definitions ("Term: meaning" or "Term is meaning"), full sentences,
  // and hand-written blanks ({{answer|wrong|wrong}})
  function parse(text) {
    var defs = [], sentences = [], blanks = [];
    text.split(/\r?\n/).forEach(function (raw) {
      var isHeading = /^\s*#{1,6}\s/.test(raw);
      var line = cleanLine(raw);
      if (!line || isHeading) return;
      var marked = line.indexOf("{{") !== -1;

      // "Term: definition", "Term - definition", "Term = definition"
      var m = marked ? null : line.match(/^([^:=]{1,50}?)\s*(?::|\s[-–—]\s|\s=\s)\s*(.{8,})$/);
      if (m && goodTerm(m[1]) && !/^\/\//.test(m[2])) { defs.push({ term: tidyTerm(m[1]), def: m[2].trim(), source: line }); return; }

      // "Term is/are/means/refers to definition"
      m = marked ? null : line.match(/^(.{1,45}?)\s+(is|are|means|refers to|stands for)\s+(.{8,})$/i);
      if (m && goodTerm(m[1]) && m[1].split(/\s+/).length <= 4) {
        defs.push({ term: tidyTerm(m[1]), def: m[3].replace(/[.]$/, "").trim(), verb: m[2].toLowerCase(), source: line });
        return;
      }

      // otherwise split into sentences
      line.replace(/([.!?])\s+(?=[A-Z<"`({])/g, "$1\n").split("\n").forEach(function (raw) {
        var s = plain(raw).trim();
        var words = s.split(/\s+/).length;
        if (words < 5 || words > 45) return;
        sentences.push(s);
        var b = raw.match(BLANK);
        if (b) {
          var quote = plain(raw.replace(BLANK, "\u0000")).replace("\u0000", "_____").trim();
          var alts = b[1].split("~").map(function (w) { return w.trim(); });
          blanks.push({ sentence: s.replace(b[1], alts[0]), quote: quote.replace(b[1], alts[0]), answer: alts[0], accept: alts,
            wrong: b[2].split("|").slice(1).map(function (w) { return w.trim(); }) });
        }
      });
    });
    return { defs: dedupe(defs), sentences: sentences, blanks: blanks };
  }

  // reads uploaded files as text. done(texts, skippedNames)
  function readFiles(files, done) {
    var list = Array.prototype.slice.call(files);
    if (!list.length) { done([], []); return; }
    var texts = [], skipped = [], left = list.length;
    function finish() { if (--left === 0) done(texts, skipped); }
    list.forEach(function (f) {
      var ok = /\.(txt|md|markdown|html?|css|csv)$/i.test(f.name) || /^text\//.test(f.type);
      if (!ok) { skipped.push(f.name); finish(); return; }
      var r = new FileReader();
      r.onload = function () {
        var t = String(r.result);
        if (/\.html?$/i.test(f.name)) {
          var doc = new DOMParser().parseFromString(t, "text/html");
          Array.prototype.forEach.call(doc.querySelectorAll("script, style, nav"), function (x) { x.remove(); });
          Array.prototype.forEach.call(doc.querySelectorAll("p, li, h1, h2, h3, h4, div, br, tr, pre"), function (x) { x.appendChild(doc.createTextNode("\n")); });
          t = doc.body ? doc.body.textContent : t;
        }
        texts.push(t.replace(/\n{3,}/g, "\n\n").trim());
        finish();
      };
      r.onerror = function () { skipped.push(f.name); finish(); };
      r.readAsText(f);
    });
  }

  // splits notes at headings ("# Chapter 4") and parses each part, for the Cheat Sheet
  function sections(text) {
    var out = [], cur = { heading: "", lines: [] };
    text.split(/\r?\n/).forEach(function (raw) {
      var h = raw.match(/^\s*#{1,6}\s+(.+?)\s*#*\s*$/);
      if (h) {
        if (cur.lines.join("").trim()) out.push(cur);
        cur = { heading: h[1].trim(), lines: [] };
      } else {
        cur.lines.push(raw);
      }
    });
    if (cur.lines.join("").trim()) out.push(cur);
    return out.map(function (sec) {
      var p = parse(sec.lines.join("\n"));
      return { heading: sec.heading, defs: p.defs, facts: p.sentences };
    }).filter(function (sec) { return sec.defs.length || sec.facts.length; });
  }

  // what you missed in the quiz or are still learning in the flashcards, so the Cheat Sheet can flag it
  var MISSED_KEY = "bl-missed";
  function missed() { try { return JSON.parse(localStorage.getItem(MISSED_KEY) || "[]"); } catch (e) { return []; } }
  function setMissed(list) { try { localStorage.setItem(MISSED_KEY, JSON.stringify(list)); } catch (e) {} }
  function markMissed(key) { key = norm(key); var l = missed(); if (l.indexOf(key) === -1) { l.push(key); setMissed(l); } }
  function clearMissed(key) { key = norm(key); setMissed(missed().filter(function (k) { return k !== key; })); }
  function clearAllMissed() { setMissed([]); }

  function save(text) { try { localStorage.setItem(KEY, text); } catch (e) {} }
  function saved() {
    try { var v = localStorage.getItem(KEY); return v === null ? SAMPLE : v; } catch (e) { return SAMPLE; }
  }

  window.Notes = { SAMPLE: SAMPLE, SCENARIOS: SCENARIOS, parse: parse, plain: plain, sections: sections, readFiles: readFiles, save: save, saved: saved, norm: norm,
    missed: missed, markMissed: markMissed, clearMissed: clearMissed, clearAllMissed: clearAllMissed };
})();
