<img src="docs/bolt.png" align="right" width="155" alt="Bolt the electric moose">

# BoltMoose

**BOLT** · Build, Observe, Learn, Test

**MOOSE** · Modular Open Online Study Environment

Join Bolt, the electric moose, in a workshop-themed, open-source learning platform with interactive lessons, timed tests, worked solutions, and AI-assisted community module creation. Study a topic, experiment with a formula, or make a practice module for someone else.



The first two modules cover mechanical aptitude and industrial automation. I built it because I was taking too long to solve problems I understood. I wanted to separate gaps in my knowledge from slow calculations and missed details like the word “counterclockwise.”

Open **docs/index.html** locally or serve the docs folder. No build, login, API key or tracking service required. This independent project is unaffiliated with employers and test publishers. Its original exercises are for practice and do not predict an official score.

- **Learn** starts with a lesson and worked example.
- **Guided** provides hints and editable formula calculators.
- **Test** withholds help until review. Choose a timer or practice untimed. Mechanical reasoning includes a 55-question, 25-minute simulation.
- **Sandbox** omits the run from history. Recorded attempts save locally. Export progress before changing devices or site addresses. Import replaces existing progress and custom modules.
- **Workshop** searches modules and suggests subjects. Describe a topic, copy the prompt to an AI of your choice, validate its JSON and review it manually. No model is called by this site. Try [a pneumatic cylinder example](modules/pneumatics.json).

## Finding a starting point

[Try BoltMoose in your browser](https://jherman1222.github.io/BoltMoose/). On your first visit, choose interests, intended audience, difficulty and learning mode or skip setup. Change these in Study preferences. Preferences stay in this browser and are separate from exported results. Anyone using the same browser profile can see its local history.

Search the workshop by audience and difficulty independently. Add a three-question starter on counting, playground physics or simple machines. Early childhood activities are for adults to read aloud and operate. These tags are guidance for choosing material, not an assessment of anyone’s abilities.

## Feed the Moose

Did this help you prepare for an interview or understand something new? [Leave a tip on PayPal](https://www.paypal.me/Metaldetected) if you like. A correction, better diagram or original lesson is welcome.

## Community

[Browse the study board](https://jherman1222.github.io/BoltMoose/community.html) to see topics people volunteer. Adult contributors can post a public GitHub issue with a title beginning with `[Study] `. Closing it removes it from the open board but does not erase the public issue. No private practice history is included.

See [contribution instructions](CONTRIBUTING.md) to request modules, report confusing questions or submit a lesson. On a standard GitHub Pages project URL, rating forms can open public GitHub issue drafts. Review and submit with a GitHub account or download the report privately. No background submission. Do not share private module text or progress backups.

## Hosting

On GitHub Pages select main and /docs in Settings → Pages. Run `node tests/check.cjs` before release. MIT license.
