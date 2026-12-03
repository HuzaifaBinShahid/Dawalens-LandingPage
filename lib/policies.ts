// English text taken from the app (frontend/constants/policies.ts) so both say the same thing.
import { CONTACT_EMAIL } from "./contact";

export type PolicySection = {
  heading: string;
  body?: string[];
  bullets?: string[];
  steps?: string[];
  /** Smaller headings inside a section, each with its own paragraphs. */
  parts?: { title: string; body: string[] }[];
  /** Starts a new chapter above this section. */
  chapter?: string;
};

export type PolicyDoc = {
  title: string;
  updated: string;
  intro: string;
  summary: { title: string; points: string[] };
  sections: PolicySection[];
  contactHeading: string;
  contactBody: string;
};

export const EN_PRIVACY: PolicyDoc = {
  title: 'Privacy Policy',
  updated: 'Last updated 3 December 2026',
  intro:
    'DawaLens helps you find out what a medicine is and what it is for. This page explains what the app and this website collect, where it goes and why. You can use most of the app without an account. You only need one if you want your health conditions saved.',
  summary: {
    title: 'The short version',
    points: [
      'You can scan and search without making an account.',
      'Scanned photos and symptom questions are read by Google Gemini.',
      'We do not sell your data or use advertising trackers.',
      'You can delete your account in the app or on this website.',
    ],
  },
  sections: [
    {
      chapter: 'What you share with the app',
      heading: 'Photos you scan',
      parts: [
        {
          title: 'Where the photo goes',
          body: [
            'When you scan a medicine, the photo goes to our server and then on to Google Gemini. Gemini reads the name printed on the pack and sends it back to us.',
          ],
        },
        {
          title: 'What happens to it afterwards',
          body: [
            'We do not keep the photo. Once the medicine has been identified it is thrown away. Only the name that was read stays in your history.',
          ],
        },
      ],
    },
    {
      heading: 'Symptoms you describe',
      parts: [
        {
          title: 'What is sent',
          body: [
            'Whatever you type or say about your symptoms goes to our server and then on to Google Gemini, which writes the guidance you see on screen.',
          ],
        },
        {
          title: 'Your saved health conditions',
          body: [
            'If you are signed in and have saved health conditions, they are sent along with your symptoms so the answer can take them into account. If you are signed out, no conditions are sent.',
          ],
        },
        {
          title: 'Speaking instead of typing',
          body: [
            'When you speak, your phone usually turns your voice into text using a speech service of its own. That is Apple on iPhone and Google on Android, and their own privacy policies apply. We only receive the text.',
          ],
        },
        {
          title: 'Urdu voice clips',
          body: [
            'Some phones cannot write down Urdu speech. When that happens the app records a short clip and sends it to our server and then on to Google Gemini, which writes down what you said. We use the recording for that and then delete it. The app tells you on screen when this is happening.',
          ],
        },
      ],
    },
    {
      heading: 'Your account',
      parts: [
        {
          title: 'Email, name and password',
          body: [
            'If you make an account we keep your email address and your password, and your name if you give one. Your password is stored in a scrambled form that we cannot read back.',
          ],
        },
        {
          title: 'Health conditions',
          body: [
            'You can also save long term health conditions to your account, such as diabetes or high blood pressure. They are kept so the symptom checker can take them into account every time. You choose what goes on the list and you can change it whenever you like.',
          ],
        },
        {
          title: 'Face ID and fingerprint',
          body: [
            'If you turn on Face ID or fingerprint sign in, your phone does the checking. We never see or store your face or your fingerprint.',
          ],
        },
        {
          title: 'History on your phone',
          body: [
            'When you sign in, the history, saved medicines and reminders already made on that phone are moved into your account. After that they follow you to any phone you sign in on.',
          ],
        },
      ],
    },
    {
      heading: 'Your device identifier',
      body: [
        'The first time you open the app it creates a random number for your phone and sends it with every request. Without an account, this is what keeps your history, saved medicines and reminders attached to your phone.',
        'On its own the number does not tell us who you are, and it is never used for advertising. If you sign in, we link it to your account so your earlier history can be moved across. We also note your phone model, operating system version and app version so that we can find and fix faults.',
      ],
    },
    {
      chapter: 'What we keep and who helps us',
      heading: 'What we store',
      bullets: [
        'Medicines you scan or search for, with the time, so the History screen can list them.',
        'Medicines you save.',
        'Reminders you create, including the times you chose.',
        'Your email address, name and password, if you have an account.',
        'The health conditions you save to your account.',
        'Your language and appearance choices, which stay on your phone.',
      ],
    },
    {
      heading: 'Reminders',
      body: [
        'If you set a reminder, your phone schedules it and shows it as a notification. You can turn DawaLens notifications off at any time in your phone settings.',
      ],
    },
    {
      heading: 'Companies that help us run DawaLens',
      body: ['We use a few other companies to make the app and this website work. They handle information only so that these things can run.'],
      bullets: [
        'Google Gemini reads scanned packs, answers symptom questions and writes down Urdu voice clips.',
        'Vercel hosts our server and this website. Like any host it keeps technical records, such as the internet address a request came from.',
        'A MongoDB database holds the records listed above.',
      ],
    },
    {
      heading: 'Keeping it safe',
      body: [
        'Information travels between the app and our server over an encrypted connection. We keep your records until you delete them or ask us to. No system is perfectly secure, so please use a password you do not use anywhere else.',
      ],
    },
    {
      heading: 'This website',
      body: [
        'This website does not use advertising or tracking services. If you use the delete account form, your email and password are sent to our server to check that the account is yours. This website does not save them.',
        'The waiting list form is not switched on yet, so nothing you type into it is sent to us or stored.',
      ],
    },
    {
      chapter: 'Your control',
      heading: 'What we never do',
      bullets: [
        'We do not sell your data.',
        'We do not use advertising or tracking services.',
        'We do not look at your photo library or your contacts.',
        'The app does not ask for your phone number.',
        'We do not send your health conditions anywhere except Google Gemini, and only when you ask the symptom checker a question.',
        'We do not write your email address, password or health details into our logs.',
      ],
    },
    {
      heading: 'Deleting your data',
      parts: [
        {
          title: 'If you have an account',
          body: [
            'You can delete your account yourself from the Profile screen in the app, or on the Delete account page of this website. That removes your account, your health conditions, your history, your saved medicines, your reminders and the record of doses you have taken, straight away. The details kept about the phones you signed in on are removed as well, unless someone else uses an account on the same phone.',
          ],
        },
        {
          title: 'If you never made one',
          body: [
            'If you never made an account, write to us and we will delete everything stored for your phone. Removing the app stops any further collection and clears what is kept on the phone itself.',
          ],
        },
      ],
    },
    {
      heading: 'Children',
      body: [
        'DawaLens is made for adults who look after their own medicines. It is not aimed at children under 13 and we do not knowingly collect their data.',
      ],
    },
  ],
  contactHeading: 'Questions about your data',
  contactBody: `Write to ${CONTACT_EMAIL} and a person will answer. If what the app collects ever changes, we will update this page.`,
};

export const EN_TERMS: PolicyDoc = {
  title: 'Terms of Use',
  updated: 'Last updated 14 October 2026',
  intro:
    'By using DawaLens you agree to these terms. Please read them properly, because DawaLens deals with medicines.',
  summary: {
    title: 'Please remember',
    points: [
      'DawaLens gives information. It is not a doctor or a pharmacist.',
      'The app can make mistakes, so check the name on the pack.',
      'In an emergency call Rescue 1122.',
    ],
  },
  sections: [
    {
      chapter: 'Your safety',
      heading: 'This is information, not medical advice',
      parts: [
        {
          title: 'What DawaLens does',
          body: [
            'DawaLens tells you what a medicine is and what is generally known about it. It does not diagnose you, it does not prescribe, and it can never replace a doctor or a pharmacist.',
          ],
        },
        {
          title: 'When to ask a professional',
          body: [
            'Always ask a qualified professional before you start, stop or change a medicine. In an emergency call Rescue 1122 or go to the nearest emergency department. Do not wait for the app.',
          ],
        },
      ],
    },
    {
      heading: 'The app can be wrong',
      parts: [
        {
          title: 'Scanning and symptom answers',
          body: [
            'Scanning and the symptom checker use artificial intelligence. It can misread a pack or give an answer that does not suit your situation. Always compare the name on the pack with the name the app shows before you act on anything.',
          ],
        },
        {
          title: 'Medicine information',
          body: [
            'Medicine information comes from published sources and can be incomplete or out of date. The leaflet inside the box and your pharmacist always come first.',
          ],
        },
      ],
    },
    {
      chapter: 'Using the app',
      heading: 'Your account',
      bullets: [
        'You do not need an account to scan, search or read about medicines. You only need one to save health conditions.',
        'Keep your password to yourself. You are responsible for what happens under your account, so tell us if you think someone else has got into it.',
        'Use an email address that belongs to you, because it is how we can help you if you get stuck.',
        'You can delete your account whenever you like from the Profile screen.',
      ],
    },
    {
      heading: 'Using the app responsibly',
      bullets: [
        'Use DawaLens for your own medicines, or to help someone you look after.',
        'Do not rely on it alone to decide a dose.',
        'Do not use it as a reason to put off seeing a doctor when you are unwell.',
      ],
    },
    {
      chapter: 'Legal points',
      heading: 'Availability and liability',
      body: [
        'The app needs an internet connection to identify medicines and answer symptom questions, and the service may sometimes be unavailable.',
        'DawaLens is provided as it is. As far as the law allows, we are not responsible for any loss that comes from relying on the information in the app. Nothing in these terms limits responsibility that the law does not allow us to limit.',
      ],
    },
    {
      heading: 'Changes',
      body: [
        'These terms may change as the app changes. The date at the top shows the current version, and if you keep using DawaLens after a change you are agreeing to the new terms.',
      ],
    },
  ],
  contactHeading: 'Getting in touch',
  contactBody: `Questions about these terms can go to ${CONTACT_EMAIL}.`,
};

export const EN_CONTACT: PolicyDoc = {
  title: 'Help and contact',
  updated: 'We answer in English and Urdu',
  intro:
    'If you have a question about a medicine, something in the app looks wrong, or you want to ask about your account or your data, write to us. A person will read your message.',
  summary: {
    title: 'Before you write',
    points: [
      'We answer in English and Urdu.',
      'We try to reply within two working days.',
      'Email is not for emergencies. Call Rescue 1122.',
    ],
  },
  sections: [
    {
      heading: 'Email us',
      body: [`The quickest way to reach us is ${CONTACT_EMAIL}. We try to reply within two working days.`],
    },
    {
      heading: 'Reporting a problem',
      body: ['It helps us fix things faster if you tell us three things.'],
      bullets: [
        'What you were doing and what happened instead.',
        'The name of the medicine, if it was a scan or a search.',
        'What phone you have and whether you use the app in English or Urdu.',
      ],
    },
    {
      heading: 'Your account and data',
      body: [
        'You can delete your account yourself from the Profile screen in the app, or on the Delete account page of this website. That removes your account, health conditions, history, saved medicines and reminders straight away. If you would rather we did it, or you never made an account, write to us and we will delete everything stored for you.',
      ],
    },
    {
      heading: 'Please do not email in an emergency',
      body: [
        'We cannot give medical advice and we do not read email around the clock. If someone is seriously unwell, call Rescue 1122 or go to the nearest emergency department.',
      ],
    },
  ],
  contactHeading: 'Write to us',
  contactBody: `Email ${CONTACT_EMAIL} and we will get back to you.`,
};

export const EN_DELETE: PolicyDoc = {
  title: 'Delete your account',
  updated: 'For the DawaLens app on Android and iPhone',
  intro:
    'You can remove your DawaLens account and the information saved with it at any time. It costs nothing and you do not need to give a reason.',
  summary: {
    title: 'At a glance',
    points: [
      'You can delete your account on this page, in the app or by email.',
      'Your account and saved records are removed straight away.',
      'Deletion cannot be undone.',
    ],
  },
  sections: [
    {
      heading: 'Delete it on this page',
      body: [
        'Fill in the form near the top of this page with the email and password you use in the app, tick the box and press Delete my account. You do not need to have the app installed.',
      ],
    },
    {
      heading: 'Delete it in the app',
      steps: [
        'Open DawaLens and go to the Profile screen.',
        'Check that you are signed in.',
        'Tap Delete my account.',
        'Tap Delete everything to confirm.',
      ],
    },
    {
      heading: 'Ask us to delete it',
      body: [
        `If you cannot open the app, write to ${CONTACT_EMAIL} from the email address on your account. Use the subject Delete my account. We will delete it and reply to let you know.`,
      ],
    },
    {
      heading: 'What gets deleted',
      bullets: [
        'Your email address, name and password.',
        'The health conditions saved to your account.',
        'Your scan and search history.',
        'Your saved medicines.',
        'Your reminders and the record of doses you have taken.',
      ],
    },
    {
      heading: 'What stays',
      body: [
        'We also remove the details kept about the phones you signed in on, unless someone else has signed in to their own account on the same phone. History or reminders made while you were signed out are not part of your account. Write to us if you want those removed.',
        'If you carry on using the app after deleting your account, it will record your phone again in the same way as for any new user.',
        'Deletion happens straight away and cannot be undone.',
      ],
    },
    {
      heading: 'If you never made an account',
      body: [
        'Some history, saved medicines and reminders may still be stored against the random number for your phone. The surest way to remove them is to make an account on the same phone, which moves them into it, and then delete that account. You can also write to us.',
      ],
    },
  ],
  contactHeading: 'Need a hand',
  contactBody: `Write to ${CONTACT_EMAIL}.`,
};
