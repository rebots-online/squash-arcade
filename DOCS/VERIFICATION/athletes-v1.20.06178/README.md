# On-court players · v1.20.06178

Frames from the opening point on https://squash.robin.mba/ at 1120 × 760. These are full viewport captures. The exhibition started automatically and continued after pressing 3. The camera, court geometry, physics, scoring, tactics and shot implementation were unchanged from v1.19.03936.

![Opening rally](rally.png)

![Corner approach](corner.png)

![After the interference call](recovery.png)

The faces are small and mostly turned away in this view. Players opens a separate turntable using the same head geometry and local face subscription. Procedural joints and the exaggerated reach of the original stroke targets remain visible. These are real-time character renders and do not yet match live sports photography.

The build passed lint and 62 automated tests. All 30 hosted files matched the release over certificate-verified HTTPS. The Chromium test allowed the cloud proxy certificate. On the development build I tested a local photo fit, simulated webcam capture, camera track shutdown and return to autoplay. A physical camera and native packages were outside this web check.
