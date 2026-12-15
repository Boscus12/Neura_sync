const express = require('express');

const router = express.Router();

const crisisPattern = /\b(suicide|suicidal|kill myself|hurt myself|self-harm|end my life|can't go on)\b/i;

const replies = {
  guest: {
    neurasync: 'NeuraSync connects patients with mental-health professionals and provides therapy, online counseling, and wellness resources.',
    services: 'NeuraSync offers individual therapy, group therapy, and online counseling. From a dashboard, patients can review sessions and therapists can manage patients and appointments.',
    start: 'Choose Patient or Therapist on the login or signup form, complete the profile, and you’ll see the relevant dashboard.',
    privacy: 'Use NeuraSync over a secure connection and avoid sharing passwords or highly sensitive information in chat. Mona does not provide diagnosis or emergency care.'
  }
};

const makeGuestReply = (message) => {
  const normalized = message.toLowerCase();
  if (/service|therapy|counsel|care|support/.test(normalized)) return replies.guest.services;
  if (/start|sign ?up|register|login|account/.test(normalized)) return replies.guest.start;
  if (/privacy|secure|confidential|data/.test(normalized)) return replies.guest.privacy;
  if (/what is|neura|about|who/.test(normalized)) return replies.guest.neurasync;
  return 'NeuraSync helps people connect with professional mental-health support. I can explain our services, signup process, or privacy. For diagnosis or treatment advice, please speak with a licensed professional.';
};

const makePatientReply = (message) => {
  const normalized = message.toLowerCase();
  if (/progress|healing|mood|treatment/.test(normalized)) {
    return 'Your current dashboard snapshot shows 75% treatment progress and a positive current mood. Because progress should not be inferred from a chat, use the dashboard and discuss real changes with your therapist.';
  }
  if (/session|appointment|next|tomorrow/.test(normalized)) {
    return 'The dashboard currently shows your next session as tomorrow at 10:00 AM with Dr. Johnson. Please confirm the date and time in the appointment section before traveling or joining.';
  }
  if (/article|resource|helpful|read/.test(normalized)) {
    return 'Useful next steps include reviewing the Resources section, learning about coping skills, and saving questions for your therapist. Mona can guide you there, but should not replace a personalized care plan.';
  }
  return 'I can help with your progress snapshot, upcoming session, or support resources. For symptoms that feel urgent or dangerous, contact a qualified professional or local emergency service.';
};

const makeTherapistReply = (message) => {
  const normalized = message.toLowerCase();
  if (/patient|patients|new patient/.test(normalized)) {
    return 'The demo dashboard currently lists John Doe as Stable and Jane Smith as Improving, with 75% and 85% progress respectively. These are static demo records, not live patient data.';
  }
  if (/appointment|schedule|upcoming/.test(normalized)) {
    return 'The dashboard snapshot shows scheduled activity for Jane Smith and a separate patient appointment section. Live appointment management is not yet connected, so confirm or update visits through the real scheduling system before using these details.';
  }
  if (/resource|article|practice|post/.test(normalized)) {
    return 'Use the Resources tab for practice material and the Overview tab for recent activity. You can also prepare a resource post in the dashboard; verify clinical accuracy and patient privacy before publishing.';
  }
  return 'I can review the current dashboard snapshot, patient demo records, appointments, or practice resources. I cannot access live clinical systems or make treatment decisions.';
};

router.post('/chat', (req, res) => {
  const message = typeof req.body.message === 'string' ? req.body.message.trim().slice(0, 1000) : '';
  const role = ['patient', 'therapist'].includes(req.body.role) ? req.body.role : 'guest';

  if (!message) {
    return res.status(400).json({ message: 'A message is required.' });
  }

  if (crisisPattern.test(message)) {
    return res.json({
      reply: 'I’m really sorry you’re dealing with this. If you may act on thoughts of suicide or self-harm, contact local emergency services now or use your nearest crisis service. In Rwanda, call 112 or +250 788 469 844. Stay with someone you trust and move away from anything you could use to hurt yourself.'
    });
  }

  const reply = role === 'patient'
    ? makePatientReply(message)
    : role === 'therapist'
      ? makeTherapistReply(message)
      : makeGuestReply(message);

  return res.json({ reply });
});

module.exports = router;
