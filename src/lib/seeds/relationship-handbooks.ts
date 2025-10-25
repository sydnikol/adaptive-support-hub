/**
 * KolHub OS - Relationship Handbook Seeds
 *
 * Template data for personalized support handbooks.
 * These are starting points - customize for each person in your care circle.
 */

export const relationshipHandbooks = [
  {
    personName: "Quincy",
    relationship: "primary partner",
    priority: 1,
    sections: JSON.stringify([
      {
        title: "How to Support Me",
        items: [
          "Check in about pain/energy levels before making plans",
          "Understand that 'I need space' doesn't mean 'I don't love you'",
          "Help with physical tasks when spoons are low",
          "Celebrate small wins and rest as productivity",
          "Advocate for me when I'm too tired to self-advocate"
        ]
      },
      {
        title: "Communication Preferences",
        items: [
          "Text is easier than phone calls on low-energy days",
          "Direct communication over hints",
          "Tell me if you need emotional support - I can't always read the room",
          "Remind me of things gently (ADHD time blindness is real)",
          "Use 'I feel' statements during conflicts"
        ]
      },
      {
        title: "When I'm In a Flare",
        items: [
          "Offer to handle meal prep or order food",
          "Ask before touching (pain can make touch overwhelming)",
          "Bring water/electrolytes without being asked",
          "Accept that I might cancel plans last minute",
          "Just sit with me - presence matters more than fixing"
        ]
      },
      {
        title: "Intimacy & Connection",
        items: [
          "Physical intimacy varies with pain levels - check in first",
          "Quality time can look like parallel play",
          "Words of affirmation go a long way",
          "Respect boundaries around energy for social events",
          "Celebrate non-traditional forms of intimacy"
        ]
      },
      {
        title: "Household & Care Tasks",
        items: [
          "Help with laundry folding (bending is hard)",
          "Meal prep together when I have energy",
          "Take over pet care on bad pain days",
          "Remind me about meds if I seem off-schedule",
          "Don't judge the mess - it's not laziness"
        ]
      }
    ]),
    top10: JSON.stringify([
      "1. Check pain/energy levels before making plans",
      "2. Text > phone calls on low-energy days",
      "3. 'I need space' ≠ 'I don't love you'",
      "4. Help with physical tasks when spoons are low",
      "5. Bring water/electrolytes without being asked during flares",
      "6. Accept last-minute plan changes",
      "7. Presence > fixing",
      "8. Check before touching during flares",
      "9. Celebrate rest as productivity",
      "10. Take over pet care on bad pain days"
    ]),
    communication: "Direct, text-preferred on low-energy days, appreciates check-ins",
    boundaries: JSON.stringify([
      "Don't push through pain 'for appearances'",
      "Respect need for alone time to recharge",
      "Don't question medical decisions",
      "Honor pacing limits even if you don't understand them"
    ]),
    supportNeeds: JSON.stringify([
      "Physical assistance (laundry, meal prep, pet care)",
      "Emotional support (validation, presence)",
      "Medical advocacy (appointments, insurance calls)",
      "Household management help"
    ]),
    triggerWarnings: JSON.stringify([
      "Minimize talk about body weight/appearance",
      "Avoid 'have you tried...' suggestions",
      "Don't compare to other disabled people",
      "No unsolicited medical advice"
    ]),
    sharedTasks: JSON.stringify([
      "Meal planning and prep",
      "Pet care (Quincy the cat and others)",
      "Laundry",
      "Grocery shopping",
      "Household cleaning"
    ]),
    checkInSchedule: JSON.stringify({
      frequency: "weekly",
      preferredDay: "Sunday evening",
      format: "Sit-down conversation or written if low-energy",
      topics: ["How we're feeling", "Support needs for the week", "Quality time planning", "Any concerns"]
    })
  },

  {
    personName: "Da'Veon",
    relationship: "partner",
    priority: 2,
    sections: JSON.stringify([
      {
        title: "How to Support Me",
        items: [
          "Understand that polyamory means shared support, not competition",
          "Check in about energy before social plans",
          "Help me pace activities to avoid crashes",
          "Celebrate creative projects without pressure to produce",
          "Respect boundaries around time and capacity"
        ]
      },
      {
        title: "Communication Preferences",
        items: [
          "Clear, direct communication",
          "Text updates if plans change",
          "Tell me what you need - I can't guess",
          "Use gentle reminders for important things",
          "Voice concerns before they become resentments"
        ]
      }
    ]),
    top10: JSON.stringify([
      "1. Polyamory = shared support, not competition",
      "2. Check energy levels before social plans",
      "3. Clear, direct communication always",
      "4. Text if plans change",
      "5. Help with pacing to avoid crashes",
      "6. Celebrate creativity without pressure",
      "7. Respect time and capacity boundaries",
      "8. Can't read minds - tell me what you need",
      "9. Gentle reminders appreciated (ADHD)",
      "10. Address concerns early"
    ]),
    communication: "Direct and clear, prefers text updates, values honesty",
    boundaries: JSON.stringify([
      "Respect polyam dynamics (no hierarchy pressure)",
      "Honor energy limits for social events",
      "Don't expect me to 'push through' for appearances",
      "Understand that rest is not rejection"
    ]),
    supportNeeds: JSON.stringify([
      "Emotional support and validation",
      "Help with social navigation",
      "Creative collaboration when energy allows",
      "Understanding around chronic illness limitations"
    ])
  },

  {
    personName: "Mom",
    relationship: "family",
    priority: 3,
    sections: JSON.stringify([
      {
        title: "Understanding My Disabilities",
        items: [
          "hEDS, POTS, and arthritis are real and chronic",
          "Pain and fatigue are not 'all in my head'",
          "I'm not 'too young' to be this sick",
          "Good days don't mean I'm 'better' - it's chronic",
          "My needs are valid even if you don't understand them"
        ]
      },
      {
        title: "How to Support Me",
        items: [
          "Believe me when I say I'm in pain",
          "Don't suggest I just 'try harder' or 'think positive'",
          "Respect my medical decisions even if you disagree",
          "Offer practical help (meals, rides) without judgment",
          "Accept that I'm doing my best"
        ]
      },
      {
        title: "Communication",
        items: [
          "Please don't say 'but you don't look sick'",
          "Avoid comparing me to other people with disabilities",
          "Listen more than you advise",
          "Respect boundaries even if you don't like them",
          "Ask before showing up unannounced"
        ]
      }
    ]),
    top10: JSON.stringify([
      "1. Believe me when I say I'm in pain",
      "2. My disabilities are real and chronic",
      "3. Good days don't mean I'm 'better'",
      "4. Don't say 'you don't look sick'",
      "5. Respect medical decisions",
      "6. Offer practical help without judgment",
      "7. No unsolicited advice",
      "8. Listen > advise",
      "9. Respect boundaries",
      "10. Call before visiting"
    ]),
    triggerWarnings: JSON.stringify([
      "Don't question my disability",
      "No 'have you tried yoga' suggestions",
      "Avoid body/weight comments",
      "Don't minimize pain or fatigue",
      "No religious 'healing' talk"
    ])
  },

  {
    personName: "Home Health Aide",
    relationship: "care provider",
    priority: 4,
    sections: JSON.stringify([
      {
        title: "Daily Support Tasks",
        items: [
          "Light housekeeping (dishes, laundry, tidying)",
          "Meal preparation (no leftovers, budget-friendly)",
          "Medication reminders and logging",
          "Assistance with personal care as needed",
          "Pet care (feeding, litter, playtime)"
        ]
      },
      {
        title: "Communication & Boundaries",
        items: [
          "Professional relationship - friendly but boundaried",
          "Check in about pain levels before physical tasks",
          "Follow my lead on how to help",
          "Don't rearrange things without asking",
          "Respect privacy and confidentiality"
        ]
      },
      {
        title: "Emergency Protocols",
        items: [
          "Know location of emergency meds",
          "Contact hierarchy: Quincy → Da'Veon → Mom → 911",
          "If I'm frozen/shut down, use gentle calm voice",
          "Don't force interaction during meltdowns",
          "Have my emergency card info accessible"
        ]
      }
    ]),
    top10: JSON.stringify([
      "1. Check pain levels before physical tasks",
      "2. Follow my lead on how to help",
      "3. Professional but friendly boundaries",
      "4. Don't rearrange without asking",
      "5. Respect privacy and confidentiality",
      "6. Emergency contacts: Quincy → Da'Veon → Mom",
      "7. Gentle approach during shutdowns",
      "8. Know medication locations",
      "9. Pet care included in duties",
      "10. No leftovers in meal prep"
    ]),
    sharedTasks: JSON.stringify([
      "Housekeeping (dishes, laundry, tidying)",
      "Meal prep",
      "Med reminders",
      "Pet care",
      "Errands if needed"
    ])
  },

  {
    personName: "Best Friends",
    relationship: "chosen family",
    priority: 5,
    sections: JSON.stringify([
      {
        title: "Friendship with Chronic Illness",
        items: [
          "I might cancel plans last minute - it's the illness, not you",
          "Low-key hangouts (movie nights, craft sessions) are perfect",
          "Text check-ins mean the world",
          "I can't always keep up with group chats",
          "Parallel play counts as quality time"
        ]
      },
      {
        title: "How to Support",
        items: [
          "Offer flexible plans with easy out options",
          "Bring snacks/electrolytes when you visit",
          "Don't take it personally if I'm quiet (pain/fatigue)",
          "Check in but don't require immediate responses",
          "Celebrate my wins, no matter how small"
        ]
      }
    ]),
    top10: JSON.stringify([
      "1. Last-minute cancellations = illness, not you",
      "2. Low-key hangouts are perfect",
      "3. Text check-ins appreciated",
      "4. Can't always keep up with group chats",
      "5. Parallel play = quality time",
      "6. Flexible plans with easy outs",
      "7. Bring snacks when you visit",
      "8. Don't take silence personally",
      "9. No pressure for immediate responses",
      "10. Celebrate small wins"
    ])
  }
]

export default relationshipHandbooks
