// CCP-C audio lecture scripts. One entry per exam domain.
// Text conventions: blank line = new paragraph; [[...]] = a dose or target to check against local protocol
// (spoken normally, highlighted in the transcript); a line with only (pause) = a few seconds of think time.
window.LECTURES = [
{
id: "airway",
name: "Airway and anesthesia",
items: 14,
chapters: [
{
title: "Predicting the difficult airway",
text: `Welcome to the airway and anesthesia review. This is the single heaviest domain on the CCP-C, about fourteen scored questions, so it pays to own it. We'll go in the order you'd actually think on a call: predict difficulty, prepare and resuscitate, pick your drugs, confirm the tube, then manage the patient on the vent.

Let's start with prediction. The exam loves mnemonics, so let's lock in the four big ones, each tied to a different rescue skill.

LEMON predicts difficult laryngoscopy. Look externally. Evaluate the three, three, two rule: three fingers of mouth opening, three fingers from the chin to the hyoid, and two fingers from the hyoid to the thyroid notch. Mallampati. Obstruction. And Neck mobility.

MOANS predicts difficult bag-mask ventilation. Mask seal, think beards and facial trauma. Obesity or obstruction. Age over about fifty-five. No teeth. And Stiff lungs or Snoring.

RODS predicts a difficult supraglottic airway. Restricted mouth opening, Obstruction, Distorted airway, and Stiff lungs.

SHORT predicts a difficult surgical airway. Surgery, Hematoma, Obesity, Radiation, and Tumor.

(pause)

Here's how the exam frames it. A question describes a bearded, edentulous, obese seventy-year-old and asks what is most likely to be difficult. That's MOANS, so the answer is bag-mask ventilation, not necessarily laryngoscopy.

Now the idea that has taken over critical care airway teaching: the physiologically difficult airway. The anatomy can be perfect and the patient can still die during intubation. The four big killers are hypoxemia, hypotension, severe metabolic acidosis, and right ventricular failure. If a question gives you a septic patient with a pressure of seventy-eight over forty and asks what to do before induction, the answer is almost always to resuscitate first. Fluids or blood, a pressor running or push-dose ready, and oxygen maximized. Resuscitate before you intubate.

One more mnemonic you may see is HEAVEN: Hypoxemia, Extremes of size, Anatomic challenges, Vomit, blood or fluid, Exsanguination, and Neck mobility. It was built from prehospital data, so it fits our world well.`
},
{
title: "Preoxygenation and resuscitation before induction",
text: `Next, preoxygenation. The goal is to fill the functional residual capacity with oxygen instead of nitrogen, which buys safe apnea time.

Standard practice is three minutes of tidal breathing, or eight vital-capacity breaths, on the highest oxygen you can deliver. A non-rebreather at flush rate, or a bag-valve-mask with a good seal and a PEEP valve. If the patient is breathing on their own, a BVM without assisting breaths only works if the seal is tight, because a leaky mask entrains room air.

Add apneic oxygenation: a nasal cannula at [[15 liters per minute]] left on through the attempt. Oxygen keeps diffusing down to the alveoli even without breathing, as long as the airway is open.

If the patient can't get their sats above about ninety-three percent on high-flow oxygen, think shunt. That patient needs positive pressure before induction. Non-invasive ventilation or a BVM with PEEP of five to ten. This is the setup for delayed sequence intubation: give a dissociative dose of ketamine to a combative, hypoxic patient so they tolerate preoxygenation, then paralyze once the sats are up.

Positioning matters as much as gas. Ear to sternal notch, head of the bed up around twenty to thirty degrees. Obese patients get ramped. Head-up positioning improves both preoxygenation and the laryngeal view.

(pause)

Now hemodynamics. Calculate a shock index, heart rate divided by systolic pressure. A shock index above about point nine predicts post-intubation hypotension and even arrest. Positive pressure drops venous return, and induction agents blunt sympathetic tone, so the hypovolemic patient can crash right after the tube goes in.

Fixes: volume or blood first, a pressor infusion running, and push-dose pressors drawn up. Push-dose epinephrine is commonly mixed at 10 micrograms per milliliter and given as [[10 to 20 micrograms]] every few minutes. Push-dose phenylephrine is commonly 100 micrograms per milliliter, given as [[50 to 200 micrograms]]. Also reduce the induction dose in shock, which we'll cover next.

Finally, the severe metabolic acidosis patient, think DKA or salicylate overdose. They are compensating with a huge minute ventilation. If you paralyze them and then set a normal respiratory rate, the CO2 climbs, the pH plummets, and they can arrest. Keep the apnea time short, and match their pre-intubation minute ventilation on the vent.`
},
{
title: "RSI pharmacology",
text: `Rapid sequence intubation drugs. Every dose in this chapter is from general references, so check each one against your own protocols.

Induction agents first.

Etomidate, [[0.3 milligrams per kilogram]]. Hemodynamically neutral, which is why it's popular. The exam trap is adrenal suppression. A single dose transiently suppresses cortisol synthesis, and some argue against it in sepsis, though the outcome data are mixed.

Ketamine, [[1 to 2 milligrams per kilogram]] IV for induction. It's a dissociative that releases catecholamines, so it usually maintains or raises blood pressure, and it's a bronchodilator, which makes it the classic answer for the asthmatic. The catch: in a patient who is catecholamine depleted, like late shock, ketamine can act as a direct myocardial depressant. So in profound shock, drop the dose, around half a milligram to one milligram per kilogram. The old fear of ketamine raising intracranial pressure has largely been retired.

Propofol, [[1 to 2.5 milligrams per kilogram]]. Smooth, but it drops blood pressure through vasodilation and myocardial depression. A poor choice in the hypotensive patient unless you cut the dose way down.

Midazolam can induce, but onset is slow and it causes hypotension, so it's rarely the best answer for RSI.

(pause)

Paralytics.

Succinylcholine, [[1.5 milligrams per kilogram]] IV. The only depolarizing agent. Fast onset, under a minute, and short duration, around eight to ten minutes. Know the contraindications cold: known or suspected hyperkalemia; burns, crush injuries, and spinal cord injury or stroke after the first few days, because of upregulated receptors; neuromuscular diseases like muscular dystrophy; and a personal or family history of malignant hyperthermia. It also causes bradycardia, especially with repeat dosing or in small children.

Malignant hyperthermia deserves a minute. The earliest sign is a rising end-tidal CO2 despite adequate ventilation. Masseter rigidity is another early clue. Hyperthermia is a late sign. Treatment is dantrolene, [[2.5 milligrams per kilogram]], plus active cooling and stopping the trigger.

Rocuronium, [[1 to 1.2 milligrams per kilogram]]. Non-depolarizing, onset around a minute at that dose, duration around forty-five minutes to an hour or more. No hyperkalemia risk. It can be reversed with sugammadex.

Vecuronium, about [[0.1 milligrams per kilogram]], is slower onset, used more for maintenance.

The big exam point: once you paralyze with a long-acting agent, you own that patient's sedation for the next hour. A paralyzed, awake patient is a never event, which leads us to post-intubation care.`
},
{
title: "Confirming the tube and the failed airway",
text: `You've placed the tube. How do you know it's in?

Continuous waveform capnography is the gold standard. You want a sustained square waveform across several breaths. Color change devices and auscultation are supportive, not definitive. Remember that in cardiac arrest, the end-tidal may be low but there should still be a waveform. A flat line means you assume the tube is in the esophagus until proven otherwise.

Tube depth. A common rule is about three times the tube size at the teeth, so a seven point five tube sits around twenty-two to twenty-three centimeters at the lip. On chest x-ray, the tip should be about two to four centimeters above the carina, roughly at the level of the clavicles.

(pause)

The intubated patient who suddenly deteriorates. You know this one: DOPE. Displacement, Obstruction, Pneumothorax, and Equipment failure. Some add an S for Stacked breaths, auto-PEEP, which is classic in asthma and COPD. The first move is to take the patient off the vent and bag them. If bagging is easy and the patient improves, the problem is the ventilator or its settings. If bagging is hard, the problem is the patient or the tube.

For stacked breaths, the fix is to disconnect the vent and gently press on the chest to let the trapped air out, then come back with a lower rate, a shorter inspiratory time, and a longer expiratory time.

Now the failed airway. Be clear on the definitions. A failed airway is three unsuccessful attempts by an experienced operator, or inability to maintain oxygenation. The second part is the one that matters. If you can oxygenate with a BVM or supraglottic device, you have time. If you can't intubate and can't oxygenate, that's the emergency. The answer is a surgical airway, now, without more laryngoscopy attempts.

The usual sequence after a failed attempt: optimize and reoxygenate, try once more with a change, like a bougie, video laryngoscope, or better position, then place a supraglottic airway, then go surgical.

In adults, the preferred surgical airway is a cricothyrotomy through the cricothyroid membrane. In young children, usually under around ten to twelve years, surgical cric is generally avoided because the membrane is tiny and the cricoid is the narrowest part of the airway, so needle cricothyrotomy is the usual answer. Needle cric oxygenates, but it ventilates poorly, so CO2 builds up. It's a bridge, not a destination.`
},
{
title: "Post-intubation sedation and the ventilator",
text: `Post-intubation care. The modern approach is analgesia first. A tube in the trachea hurts, so treat pain before you add sedation.

Common choices: fentanyl, around [[1 to 2 micrograms per kilogram]] bolus, or as an infusion. Propofol infusion, roughly [[5 to 50 micrograms per kilogram per minute]], with a watch on blood pressure. Ketamine infusions are popular in the hemodynamically fragile patient. Midazolam infusions are used too but tend to accumulate.

Use a sedation scale. The RASS runs from plus four, combative, down to minus five, unarousable. A typical transport target is minus one to minus two, unless the patient is paralyzed, in which case you aim deeper and watch for signs of awareness: tachycardia, hypertension, and tearing.

(pause)

Ventilator basics. Start with ideal body weight, not actual weight. For males, 50 kilograms plus 2.3 kilograms for each inch over five feet. For females, 45.5 kilograms plus 2.3 for each inch over five feet. So a six-foot male has an ideal body weight of about 77.6 kilograms, whether he weighs seventy or a hundred and seventy.

Lung-protective settings: a tidal volume of [[6 to 8 milliliters per kilogram of ideal body weight]], with ARDS patients down at six. PEEP of [[5]] to start. A rate around [[14 to 18]] for most patients, but higher for the acidotic patient, as we said. Start FiO2 at one hundred percent, then wean to a sat of about [[92 to 98 percent]].

Keep the plateau pressure under [[30 centimeters of water]]. Peak pressure reflects airway resistance plus lung compliance. Plateau pressure, measured with an inspiratory hold, reflects compliance alone. So if peak pressure climbs but plateau stays the same, think resistance: a kinked tube, secretions, biting, or bronchospasm. If both peak and plateau climb, think compliance: pneumothorax, mainstem intubation, pulmonary edema, or abdominal distension.

To fix oxygenation, adjust FiO2 and PEEP. To fix CO2, adjust rate and tidal volume, which together set minute ventilation. That relationship shows up on almost every CCP-C vent question.

Last, the head-injured patient. Aim for normal CO2, an end-tidal around [[35 to 40]]. Hyperventilation is only for active signs of herniation, as a brief bridge, because it causes cerebral vasoconstriction and ischemia.`
},
{
title: "Airway recap and exam traps",
text: `Let's lock it in with a rapid recap. Try to answer each one before I do.

(pause)

Bearded, edentulous elderly patient. What's difficult? Bag-mask ventilation. MOANS.

Septic patient, blood pressure seventy-eight over forty, needs a tube. First step? Resuscitate before you intubate, with fluids, pressors, and push-dose ready.

DKA patient, respiratory rate thirty-six, needs intubation. Biggest vent risk? Setting the rate too low and losing respiratory compensation. Match their minute ventilation.

Burn patient, three days out, needs a tube. Which paralytic should you avoid? Succinylcholine, because of hyperkalemia risk. Use rocuronium.

Rising end-tidal CO2 and jaw rigidity after succinylcholine. Diagnosis and drug? Malignant hyperthermia, and dantrolene.

(pause)

Intubated patient desaturates suddenly, and the vent alarms high pressure. First step? Disconnect and bag. Then work through DOPE.

Peak pressure up, plateau unchanged. Resistance or compliance? Resistance. Check for kinks, secretions, biting, or bronchospasm.

Can't intubate, can't oxygenate, adult patient. Next step? Surgical cricothyrotomy.

Same scenario in a six-year-old? Needle cricothyrotomy.

Six-foot male, how do you set tidal volume? Off ideal body weight, about 78 kilograms, so roughly 470 to 620 milliliters.

Head-injured patient without signs of herniation. End-tidal target? Normal, about 35 to 40.

That's airway and anesthesia. After this, take a block of airway questions in the practice app and see which of these stuck. A reminder: doses and targets in this lecture are from general references, so check them against your service's protocols.`
}
]
},
{
id: "cardiac",
name: "Cardiac",
items: 13,
chapters: [
{
title: "Acute coronary syndromes and STEMI equivalents",
text: `Welcome to the cardiac review. Cardiac is the second heaviest domain on the CCP-C, about thirteen questions, and it's where the exam leans hardest on critical care specifics: hemodynamic numbers, drips, and mechanical support. We'll start with what you already know well, acute coronary syndromes, and push it to the critical care level.

Localizing the STEMI. Inferior is two, three, and aVF, usually the right coronary artery. Anterior is V1 through V4, the left anterior descending. Lateral is one, aVL, V5, and V6, the circumflex or diagonal branches.

The inferior MI has two exam traps. First, look for right ventricular involvement with a right-sided lead, V4R. ST elevation there means the RV is involved, and the patient is preload dependent. Nitrates and aggressive diuresis can crash their pressure. Treat hypotension with fluid boluses. Second, inferior MIs often cause bradycardia and heart blocks, because the RCA usually supplies the AV node.

(pause)

STEMI equivalents. These are patterns that mean an occluded artery without classic ST elevation.

Posterior MI: ST depression in V1 through V3, with tall R waves. Confirm with posterior leads, V7 through V9.

De Winter T waves: upsloping ST depression at the J point with tall, symmetric T waves in the precordial leads. That's a proximal LAD occlusion.

Wellens syndrome: deep inverted or biphasic T waves in V2 and V3, in a patient who is often pain free at the time. It signals critical LAD stenosis. Don't stress test these patients, because they can infarct.

Left bundle branch block or paced rhythm: use the Sgarbossa criteria. Concordant ST elevation of one millimeter or more in any lead. Concordant ST depression of one millimeter or more in V1 through V3. Or excessively discordant ST elevation. The modified Smith version defines that as ST elevation at least a quarter of the depth of the preceding S wave.

Diffuse ST depression with ST elevation in aVR suggests left main or multivessel disease.

Treatment in transport usually involves anticoagulation and antiplatelets you're continuing or starting per protocol. Unfractionated heparin is often [[60 units per kilogram bolus, max 4,000 units, then 12 units per kilogram per hour, max 1,000 units per hour]]. Know your service's version. And remember the contraindications to fibrinolytics if you're transporting post-lytic patients: any prior intracranial hemorrhage, recent ischemic stroke, suspected aortic dissection, and active bleeding are absolute.`
},
{
title: "Hemodynamic monitoring and shock profiles",
text: `Hemodynamic monitoring. This chapter is pure numbers, so it's a good one to replay.

Arterial lines first. A good waveform has a sharp upstroke, a dicrotic notch, and a clear downslope. The transducer must be leveled at the phlebostatic axis: the fourth intercostal space, mid-axillary line, roughly the level of the right atrium. If the transducer is too low, the reading is falsely high. If it's too high, the reading is falsely low. An overdamped waveform, think air bubbles, clots, or kinks, looks blunted and underestimates systolic pressure. An underdamped, whippy waveform overestimates systolic pressure. Mean arterial pressure is the most reliable number either way.

(pause)

Normal values. Say them along with me.

Central venous pressure, about [[2 to 8 millimeters of mercury]]. Pulmonary artery pressure, about [[15 to 30 systolic over 8 to 15 diastolic]]. Pulmonary artery occlusion pressure, or wedge, about [[8 to 12]]. Cardiac output, [[4 to 8 liters per minute]]. Cardiac index, cardiac output divided by body surface area, about [[2.5 to 4 liters per minute per meter squared]]. Systemic vascular resistance, about [[800 to 1,200 dynes]].

CVP reflects right-sided preload. Wedge reflects left-sided preload. SVR is left-sided afterload.

Now shock profiles. This is the money table for the exam.

Hypovolemic shock: CVP low, wedge low, cardiac output low, SVR high. The tank is empty and the vessels are clamping down.

Cardiogenic shock: CVP high, wedge high, cardiac output low, SVR high. The pump failed, so pressure backs up behind it.

Distributive shock, like early sepsis: preload low or normal, cardiac output normal or high, and SVR low. The vessels are dilated. Late sepsis can tip into low output too.

Obstructive shock varies with the cause. Tamponade gives you equalization of pressures: CVP, PA diastolic, and wedge all come together at roughly the same number. Massive PE gives you a high CVP and high PA pressures, with a normal or low wedge, because blood can't get through the lungs to the left side.

(pause)

Quick check. High wedge, low cardiac index, high SVR. Cardiogenic. Low SVR, high cardiac output. Distributive. CVP, PA diastolic and wedge all around eighteen. Tamponade.`
},
{
title: "Vasoactive and antiarrhythmic drips",
text: `Drips. You will be tested on receptors and on what each drug does to the hemodynamic profile. Every dose here needs checking against your protocols.

Norepinephrine is first line in septic shock. Mostly alpha-1, some beta-1, so it raises SVR with a modest bump in contractility. Typical range is around [[2 to 30 micrograms per minute]], or about [[0.05 to 0.5 micrograms per kilogram per minute]].

Epinephrine: beta at low doses, more alpha at higher doses. Typical infusion around [[2 to 10 micrograms per minute]] and up. It increases heart rate, contractility, and lactate.

Vasopressin works on V1 receptors, not adrenergic receptors, so it still works in acidosis. It's a fixed-dose add-on in septic shock, around [[0.03 to 0.04 units per minute]], not titrated.

Phenylephrine is pure alpha-1. It raises SVR, and can cause reflex bradycardia. Useful when the problem is pure vasodilation with a fast heart rate, poor in cardiogenic shock.

Dopamine is dose dependent, roughly dopaminergic at low doses, beta in the middle, alpha at high. Range [[5 to 20 micrograms per kilogram per minute]]. It's fallen out of favor because of arrhythmias.

(pause)

Inotropes for the failing pump.

Dobutamine, mostly beta-1, around [[2.5 to 20 micrograms per kilogram per minute]]. It increases contractility, but it can drop blood pressure through beta-2 vasodilation, so it's often paired with norepinephrine in cardiogenic shock.

Milrinone is a phosphodiesterase inhibitor, an inodilator, around [[0.375 to 0.75 micrograms per kilogram per minute]]. It's useful in right heart failure and in patients on beta-blockers. Long half-life, especially in renal failure, and it causes hypotension.

Now the vasodilators and rate control.

Nitroglycerin, mostly venous dilation at low doses, starting around [[5 to 10 micrograms per minute]] and titrating up. Avoid in RV infarct and recent phosphodiesterase inhibitor use.

Nicardipine, a calcium channel blocker for blood pressure control, often started at [[5 milligrams per hour]], increased by 2.5 every five to fifteen minutes up to [[15 milligrams per hour]].

Esmolol, an ultra short acting beta-1 blocker, often a [[500 micrograms per kilogram]] load, then [[50 to 300 micrograms per kilogram per minute]].

That pairing matters for aortic dissection. The goal is to reduce shear force. Get the heart rate under [[60]] first with a beta-blocker, then the systolic pressure down to about [[100 to 120]] with a vasodilator if needed. Vasodilator first causes reflex tachycardia, which increases shear.

Amiodarone for stable ventricular tachycardia or rapid atrial fibrillation: often [[150 milligrams over 10 minutes, then 1 milligram per minute for 6 hours]].`
},
{
title: "Mechanical circulatory support: balloon pump, Impella, LVAD, ECMO",
text: `Mechanical circulatory support. This is where the CCP-C separates critical care from ALS, and the intra-aortic balloon pump is the most tested device.

What the balloon pump does. The balloon sits in the descending thoracic aorta. It inflates during diastole, which pushes blood back toward the coronary arteries and increases coronary perfusion. That's called diastolic augmentation. It deflates just before systole, which creates a drop in pressure so the left ventricle ejects against less resistance. That's afterload reduction. Two benefits: more oxygen supply, less oxygen demand.

Timing. Inflation happens at the dicrotic notch on the arterial waveform, which marks aortic valve closure. On the ECG, that's around the middle of the T wave. Deflation happens just before the aortic valve opens, which on the ECG is around the QRS, the R wave.

(pause)

Timing errors. There are four.

Early inflation: the balloon inflates before the aortic valve closes. The ventricle is still ejecting, so afterload goes up and you can cause aortic regurgitation. Dangerous.

Late inflation: the balloon inflates well after the notch. You lose some augmentation. Less effective, but not harmful.

Early deflation: the balloon deflates too early in diastole. You lose afterload reduction and may get retrograde flow from the coronaries. Suboptimal.

Late deflation: the balloon is still inflated as the ventricle starts to eject. The ventricle pushes against a blocked aorta, and afterload increases. Dangerous.

So the two dangerous ones are early inflation and late deflation, the ones that increase afterload.

Position. The tip sits about one to two centimeters below the left subclavian artery. On a chest x-ray, that's around the second or third intercostal space, near the carina. If the balloon migrates up, you lose the left radial pulse. If it migrates down, it can block the renal arteries, so watch for a sudden drop in urine output. And blood in the helium tubing means the balloon has ruptured. Stop pumping, clamp, and prepare for removal per protocol. Don't leave a balloon motionless for long, because clots form on it. Hand-inflate it per the manufacturer's guidance if the pump fails.

(pause)

The Impella is a microaxial pump placed across the aortic valve, pulling blood from the left ventricle into the aorta. Watch for position alarms, hemolysis, which shows up as dark or tea-colored urine, and limb ischemia at the insertion site.

LVADs are continuous flow, so the patient may have no palpable pulse and an unreliable automated cuff. Use a Doppler for an opening pressure, and a typical MAP goal is around [[70 to 90]]. Key troubleshooting: check the controller, power, and driveline. Suction events, where the ventricle collapses around the inflow cannula, are treated with volume. Current guidance allows chest compressions in the unresponsive LVAD patient with no evidence of flow, but follow your protocol.

ECMO. Veno-arterial ECMO supports both the heart and lungs: blood comes out of a vein and returns to an artery. Veno-venous ECMO supports the lungs only: the patient's own heart still has to pump. So for cardiogenic shock, VA. For severe ARDS with a working heart, VV.`
},
{
title: "Pacing, electrical therapy, and transport rhythms",
text: `Electrical therapy and pacing.

Synchronized cardioversion for unstable tachycardias with a pulse. Energies vary by device and protocol, but on a biphasic device a common start is [[120 to 200 joules]] for atrial fibrillation, [[50 to 100 joules]] for atrial flutter and narrow regular SVT, and [[100 joules]] for monomorphic VT. Polymorphic VT gets unsynchronized defibrillation, because the device can't reliably sync to it.

Transcutaneous pacing. Turn up the milliamps until you see electrical capture, a wide QRS after each pacer spike, then confirm mechanical capture with a pulse, ideally femoral, since the muscle twitches can fool you at the carotid. Then set the output about ten percent above threshold. Sedate and treat pain.

(pause)

Transvenous pacing. Know the failure terms.

Failure to capture: you see pacer spikes without a QRS after them. Increase the output in milliamps, check connections, and reposition the patient or the lead.

Failure to sense, or undersensing: the pacer fires without noticing the patient's own beats, so spikes land in random places, including on a T wave. That can trigger R on T and VF. Fix it by increasing the sensitivity, which means lowering the millivolt number.

Oversensing: the pacer sees something that isn't a QRS, like muscle movement or a T wave, and holds back pacing when it shouldn't. Fix it by decreasing the sensitivity, which means raising the millivolt number.

Failure to pace: no spikes when there should be. Think battery, connection, or oversensing.

Now electrolytes and rhythms on the exam. Hyperkalemia: peaked T waves, then a wide QRS, then a sine wave. Treat with calcium to stabilize the membrane first, then shift potassium with insulin and dextrose, albuterol, and sometimes bicarbonate. Hypokalemia: flattened T waves and U waves. Hypomagnesemia with a long QT can progress to torsades. Treat torsades with magnesium, around [[2 grams IV]].

Pericardial tamponade on the monitor: tachycardia, low voltage, and electrical alternans. Beck's triad is hypotension, distended neck veins, and muffled heart sounds. Pulsus paradoxus, a drop in systolic pressure of more than ten millimeters during inspiration, is another clue. Treatment is pericardiocentesis. Bridge with fluids, and avoid positive pressure if you can, since it drops preload further.`
},
{
title: "Cardiac recap and exam traps",
text: `Rapid recap. Answer before I do.

(pause)

Inferior STEMI, hypotensive after nitroglycerin, ST elevation in V4R. What's going on and what's the fix? Right ventricular infarct. It's preload dependent, so give fluid and stop the nitrates.

ST depression V1 through V3 with tall R waves. Posterior MI. Get V7 through V9.

Pain-free patient with deep, symmetric T wave inversions in V2 and V3. Wellens. Critical LAD stenosis.

(pause)

High wedge, low cardiac index, high SVR. Cardiogenic shock.

Low wedge, high cardiac output, low SVR. Distributive.

CVP, PA diastolic, and wedge all equal. Tamponade.

Transducer below the phlebostatic axis. Reads falsely high.

Septic shock, first line pressor? Norepinephrine. Add vasopressin as a fixed dose.

Aortic dissection. What comes first, rate or pressure? Rate, with a beta-blocker, to under 60. Then pressure.

(pause)

Balloon pump. Inflate when? At the dicrotic notch. Deflate when? Just before systole, around the R wave.

The two dangerous timing errors? Early inflation and late deflation.

Lost left radial pulse after moving the patient. Balloon migrated up. Drop in urine output, migrated down. Blood in the tubing, balloon rupture.

LVAD patient with no palpable pulse. Normal? Yes. Use a Doppler for the MAP.

VA or VV ECMO for cardiogenic shock? VA.

Pacer spikes with no QRS after them. Failure to capture. Spikes landing on T waves. Undersensing. Raise the sensitivity by lowering the millivolt number.

That's cardiac. Next, go do a block of cardiac questions in the practice app. And as always, check every dose and target in this lecture against your own protocols before you rely on it.`
}
]
}
];

// Domains planned but not yet written, shown as "coming" in the player.
window.PLANNED = [
["Trauma and burns",12],["General medical",11],["Respiratory",11],["Neuro",10],["Pediatrics",9],
["Maternal and fetal",8],["Transport and safety",7],["Toxicology and environmental",5],["Special populations",5],["Professional",5]
];
