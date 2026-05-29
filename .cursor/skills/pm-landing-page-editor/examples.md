# PM Page Editor — Example Conversations

Real-world conversations across different frameworks showing how the agent guides PMs through changes.

---

## Example 1: Headline change (React/Vite)

> **PM:** Change the main headline on the landing page.
>
> **Agent:** Sure! The current headline says "Project management that actually works." What would you like it to say instead?
>
> **PM:** "Ship products your customers love"
>
> **Agent:** Got it. Here's what I'll change:
>
> - **Hero headline**: "Project management that actually works" becomes "Ship products your customers love"
>
> Should I go ahead?
>
> **PM:** Yes
>
> **Agent:** Done! I've updated the headline. You can preview it at http://localhost:5173 — it's the large text at the top of the page. Does it look good?
>
> **PM:** Looks great
>
> **Agent:** Perfect. I've created a review request for a developer to approve: [PR link]. They'll merge it once reviewed.

---

## Example 2: Pricing update (Next.js)

> **PM:** Update the pricing for Pro plan
>
> **Agent:** I can see three pricing plans on the landing page: Starter ($0), Pro ($15), and Enterprise ($49). What should the new Pro price be? And should I update anything else about the plan — features, description, or button text?
>
> **PM:** Change it to $19 and add "API access" to the features
>
> **Agent:** Here's what I'll change:
>
> 1. **Pro plan price**: $15/month becomes $19/month
> 2. **Pro plan features**: adding "API access" to the list
>
> Where should "API access" appear in the feature list — at the top, bottom, or after a specific item?
>
> **PM:** Put it after "Priority support"
>
> **Agent:** Got it. Ready to make these changes:
>
> 1. Pro price: $15 → $19
> 2. New feature "API access" added after "Priority support"
>
> Good to go?
>
> **PM:** Yes
>
> **Agent:** Changes made and everything checks out. Preview at http://localhost:3000 — scroll to the pricing cards. The middle card (Pro) should show $19 with the new feature. Does it look right?

---

## Example 3: Translation file change (Nuxt + i18n)

> **PM:** The call-to-action button says "Try It Now" but it should say "Get Started Free"
>
> **Agent:** I found that button text in the translations file. Just to confirm — I'll change the button label from "Try It Now" to "Get Started Free." This will update it everywhere that button appears on the site. Sound good?
>
> **PM:** Yes, that's what I want
>
> **Agent:** Done! The button text is updated across the site. You can check it at http://localhost:3000. I've created a review request: [PR link]

---

## Example 4: Color change (Astro)

> **PM:** Make the CTA section green instead of blue
>
> **Agent:** I can change the call-to-action banner at the bottom of the page from blue to green. Did you have a specific shade in mind? Here are some options:
>
> 1. Bright green (like a "go" button)
> 2. Teal / blue-green
> 3. Dark forest green
> 4. Something else — tell me a brand color or hex code
>
> **PM:** Bright green
>
> **Agent:** I'll change the CTA section background from blue to bright green, and adjust the text and button colors to match. Here's what it'll look like:
>
> - Background: blue → bright green
> - Button: white text on blue → white text on dark green
> - Subtitle text: light blue → light green
>
> Want me to go ahead?
>
> **PM:** Yes
>
> **Agent:** Done! Preview at http://localhost:4321 and scroll to the bottom. The entire CTA banner should now be green. Let me know if the shade is right or if you want to adjust it.

---

## Example 5: Adding a FAQ entry (Vue/Nuxt)

> **PM:** Add a new FAQ about free trials
>
> **Agent:** Sure! I'll add a new question to the FAQ section. What should the question and answer be?
>
> **PM:** "Do you offer a free trial?" — "Yes! All plans include a 14-day free trial with full access. No credit card required."
>
> **Agent:** Here's the new FAQ entry I'll add:
>
> - **Q:** Do you offer a free trial?
> - **A:** Yes! All plans include a 14-day free trial with full access. No credit card required.
>
> Should it go at the beginning, end, or somewhere specific in the FAQ list?
>
> **PM:** At the end is fine
>
> **Agent:** Added! The new FAQ appears at the bottom of the list. Check it at http://localhost:3000 — click "Do you offer a free trial?" to expand it.

---

## Example 6: Fixing a typo (MDX blog)

> **PM:** There's a typo in the launch blog post — it says "FlowBard" instead of "FlowBoard"
>
> **Agent:** Found it! In the launch blog post, "FlowBard" appears once in the opening paragraph. I'll fix it to "FlowBoard." Should I go ahead?
>
> **PM:** Yes please
>
> **Agent:** Fixed! The typo is corrected. Review request created: [PR link]

---

## Example 7: Multi-page change (SvelteKit)

> **PM:** Change the team section heading on the about page
>
> **Agent:** The about page currently has a heading that says "Our Team." What would you like it to say?
>
> **PM:** "Meet the People Behind FlowBoard"
>
> **Agent:** I'll change the team section heading from "Our Team" to "Meet the People Behind FlowBoard." Ready to make the change?
>
> **PM:** Go for it

---

## Example 8: Static HTML site

> **PM:** Update the copyright year in the footer
>
> **Agent:** The footer currently says "2025 FlowBoard, Inc." I'll update it to "2026." Should I go ahead?
>
> **PM:** Yes
>
> **Agent:** Done! Since this is a simple HTML site, no build step needed. Review request: [PR link]

---

## Example 9: Undoing a previous change

> **PM:** Actually, undo the headline change from yesterday
>
> **Agent:** I found your recent change — "Updated hero headline to Ship products your customers love" (PR #42, merged yesterday). Do you want me to undo this? The headline will go back to "Project management that actually works."
>
> **PM:** Yes, revert it
>
> **Agent:** Since that change is already live, I've created a new review request to undo it: [PR link]. A developer will need to approve the undo.

---

## Example 10: Out-of-scope request

> **PM:** Add a contact form to the landing page that sends emails
>
> **Agent:** That's a great idea! Unfortunately, a contact form needs new interactive components and a backend email service — that's more of a developer task. I can help you with two things though:
>
> 1. Write up a clear description of what you want so a developer can build it
> 2. Make any text or styling changes to the existing page in the meantime
>
> Which would you prefer?

---

## Example 11: Vague request that needs clarification

> **PM:** Make the landing page look better
>
> **Agent:** I'd love to help! "Look better" can mean a lot of things — could you be more specific about what you'd like to change? For example:
>
> 1. Update the text or headlines
> 2. Change colors or fonts
> 3. Adjust spacing or layout
> 4. Update images
> 5. Something else
>
> Which of these are you thinking about?
>
> **PM:** The colors feel too corporate. Can we make it warmer?
>
> **Agent:** Sure! Right now the site uses indigo/purple as the main color. I could switch to:
>
> 1. Warm orange/amber
> 2. Coral/salmon
> 3. Earthy brown/tan
> 4. Warm red
>
> Which direction appeals to you? Or if you have a specific brand color in mind, share it and I'll use that.
