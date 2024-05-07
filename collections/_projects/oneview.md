---
layout: project
position: top-left
html_id: oneview
preview_image: oneview.jpg
preview_title: OneView
preview_text: Drag & Drop Credit Report in a Web Page
link: https://www.equifax.com/business/product/oneview/
link_text: Equifax
tech_stack:
  - java-plain
  - spring-original
  - react-original
  - storybook-plain
full_title: OneView Customizable Credit Report
context: Work Project
time_frame: 6 Months
person_count: 3 People
role: Primary API Dev & Assistant React Dev
summary: After working at Equifax for a couple of months, my team lead tapped me to join a new team being spun up to create a new product. Despite being the newest member to the team, I was the only person on the API team with any experience in front-end development. We were tasked to make a "Customizable Consumer Credit Report" by letting the user drag and drop different sections of the credit report in different orders. We started by working on 3 separate parts. The other Backend Developer started the API the front-end would use, the Front End Developer started making the drag-and-drop framework so by the time we finished the backend we could contribute by implementing individual modules for the credit report, and I was working on a translation layer for the data models coming from the old C mainframe. With those initial parts completed, everyone on the team was working on finishing each of the modules. The final portion required was the creation of a "pretty-printed" PDF of the report so the customer could print it out to see if they liked how it looked on paper. We did this by spinning up a new micro API that took in the ordering system of the modules, rendered it on a headless Chromium Browser, and sent back the print view of the page as a PDF. This guaranteed all PDFs would look the same regardless of the customer's browser. 
analysis_image: oneview_analysis.png
improvement_image: oneview_bad.png
analysis_good: This is the project I'm most proud of being a part of. We had a small team, formed and stormed fairly quickly and moved onto performing for the majority of the project's run time. We were able to push multiple builds per day, essentially as soon as we had QA'ed another's work we would get it out so it could be integrated with the cloud platform as soon as possible. The faster we could move to get pieces into the platform, the faster that team could start running full integration simulations and usability tests.
analysis_improvement: The original primary front-end developer left midway through due to getting a better offer elsewhere and we needed to hire a new person in the interim. Getting them up to speed while I was still learning was a challenge. This experience has lead me to try and grok more than just the immediate codebase I'm working in and document what I do so I can keep my bus factor low. This proved useful when it came time to train my team's replacements once we had completed the product.
analysis_learned: I learned a lot on this project. Prior to this I had only done minimal enterprise-level API work with Java, and my front-end experience was very patchy in that I always was learning just enough to complete the project and I decided to dedicate myself to fully learning react for the duration of the project and further. Storybook was also a very interesting live-testing framework we used to be able to mock and stub out unfinished sections so we could give the product team an idea of how the project was coming.
analysis_learned_icons:
  - spring-original
  - react-original
  - storybook-plain
---