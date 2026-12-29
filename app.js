(()=>{

'use strict';
// RestPlay v8 — native board, admin dialogs and an isolated game viewport.
const ARTWORK="\u003csvg xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" xmlns:inkscape=\"http://www.inkscape.org/namespaces/inkscape\" width=\"2780\" height=\"3944\" viewBox=\"0 0 2780 3944\" lang=\"ko\">\n\u003ctitle>쉬어가; 놀다가 · 키오스크 화면 디자인 v8\u003c/title>\n\u003cdefs>\n\u003cstyle>svg:root{--bg:#F4F7F6;--paper:#FFFFFF;--line:#DCE3E1;--ink:#171C26;--muted:#5E6B78;--cta:#16A372;--hover:#118A60;--navy:#1E2532;--wait:#D98A2B;--wait-bg:#FEF5E7;--danger:#D94E4E;--off-bg:#E8ECEB;--off-text:#8D99A4;--off-line:#D6DDDB;--mint:#E6F7F0;--rose:#FFF1F1;--veil:#1E253280;--shade:#1E253240;}text{font-family:Pretendard,sans-serif;letter-spacing:-.01em;font-variant-numeric:tabular-nums}.heading,.brandName,[data-slot=table]{font-family:'Gmarket Sans',sans-serif;font-weight:700;letter-spacing:-.03em}\n\u003c/style>\n\u003cfilter id=\"soft-shadow\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"145%\">\u003cfeGaussianBlur in=\"SourceAlpha\" stdDeviation=\"7\"/>\u003cfeOffset dy=\"5\" result=\"offset\"/>\u003cfeFlood flood-color=\"var(--navy)\" flood-opacity=\".1\"/>\u003cfeComposite in2=\"offset\" operator=\"in\"/>\u003cfeMerge>\u003cfeMergeNode/>\u003cfeMergeNode in=\"SourceGraphic\"/>\u003c/feMerge>\u003c/filter>\n\u003cg id=\"brand\">\u003cimage x=\"0\" y=\"0\" width=\"98\" height=\"59.42553191489362\" xlink:href=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGNsYXNzPSJraXR0eSIgdmlld0JveD0iMCAwIDk0IDU3IiBzaGFwZS1yZW5kZXJpbmc9ImNyaXNwRWRnZXMiIHJvbGU9ImltZyI+PHRpdGxlPu2DkOyglSDrgpjruYQ8L3RpdGxlPjxzdHlsZT4uc3F1aW50LC55YXdue29wYWNpdHk6MH08L3N0eWxlPjxwYXRoIGZpbGw9IiMwODBkMTgiIGQ9Ik0xMiA0OUg3OVY1MEg4NVY1Mkg3NlY1M0gyNVY1MkgxM1Y1MUg5VjUwSDEyWiIgLz48ZyBjbGFzcz0idGFpbCI+PHBhdGggZmlsbD0iIzA4MGQxZCIgZD0iTTMzIDQzSDE2VjQySDExVjQwSDhWMzdINlYzNEg0VjI0SDZWMjFIOVYxOUgxNVYyMUgxOFYyNEgyMFYzMUgyM1YzM0gzM1oiIC8+PHBhdGggZmlsbD0iI2EyYWJkZiIgZD0iTTMwIDQwSDE2VjM5SDEyVjM3SDEwVjM0SDhWMzJIN1YyNUg5VjIzSDE1VjI1SDE3VjMySDIwVjM2SDMwWiIgLz48cGF0aCBmaWxsPSIjZmZmYWYyIiBkPSJNOCAzMlYyNEgxMFYyMkgxNFYyNEgxNlYzMUgxM1YzM0gxMFYzNUg5VjMyWiIgLz48cGF0aCBmaWxsPSIjZGNlMmZmIiBkPSJNNyAyNUg5VjMwSDEyVjMySDEwVjM0SDlWMzJIN1oiIC8+PC9nPjxwYXRoIGZpbGw9IiMwODBkMWQiIGQ9Ik0yMCA0NkgxOFY0M0gxNlYzNkgxOFYzMkgyMFYyOUgyNFYyN0gzMVYyNkg0OFY1MEgyMVY0OEgyMFoiIC8+PHBhdGggZmlsbD0iI2EyYWJkZiIgZD0iTTIwIDQySDE5VjM2SDIxVjMySDI0VjMwSDM2VjQ3SDIzVjQ1SDIwWiIgLz48cGF0aCBmaWxsPSIjZGNlMmZmIiBkPSJNMTkgNDBWMzZIMjFWMzNIMjNWMzFIMjZWMjlIMzZWNDNIMjNWNDFIMjFWNDBaIiAvPjxwYXRoIGZpbGw9IiNmZmZhZjIiIGQ9Ik0yMSAzNlYzM0gyNFYzMUgyNlYyOUgzNVYzOUgyNFYzN0gyMlYzNloiIC8+PHBhdGggZmlsbD0iIzA4MGQxZCIgZD0iTTMyIDQ0VjQySDI4VjQwSDI1VjM3SDIzVjMzSDIxVjIzSDIzVjE5SDI1VjhIMjZWNUgyOFYzSDM0VjVIMzdWN0g0MFY5SDUyVjdINTVWNUg1OFYzSDY0VjVINjZWOEg2N1YyMEg2OVYzNUg2NFY0MUg2MFY0NVoiIC8+PHBhdGggZmlsbD0iI2EyYWJkZiIgZD0iTTMxIDQwVjM4SDI3VjM1SDI1VjMySDI0VjI0SDI2VjIwSDI4VjhIMzBWNkgzM1Y4SDM2VjEwSDM5VjEySDUzVjEwSDU2VjhINTlWNkg2M1Y5SDY0VjIwSDY2VjM0SDYyVjM4SDU5VjQxSDM0VjQwWiIgLz48cGF0aCBmaWxsPSIjZGNlMmZmIiBkPSJNMjcgMzVWMzNIMjVWMjVIMjZWMjBIMjhWOEgzMFY2SDMzVjhIMzZWMTBIMzlWMTJINTNWMTBINTZWOEg1OVY2SDYzVjlINjRWMjBINjZWMzRINjFWMzhINTdWNDBIMzNWMzhIMzBWMzVaIiAvPjxwYXRoIGZpbGw9IiNmZmZhZjIiIGQ9Ik0yNyAzMlYyMUgyOVY4SDMwVjZIMzNWOEgzNlYxMEgzOVYxMkg1M1YxMEg1NlY4SDU5VjZINjJWMTBINjNWMThINjRWMzJINjFWMzVINTZWMzhIMzdWMzdIMzJWMzVIMjlWMzJaIiAvPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0yOSAxOVY4SDMwVjZIMzNWOEgzMVYxOEgzMFYxOVpNMzkgMTJINTNWMTRIMzlaIiAvPjxwYXRoIGZpbGw9IiNmYzkzYTQiIGQ9Ik0zMSAxN1YxMEgzM1YxMkgzNlYxNEgzNFYxNkgzMlYxN1pNNTYgMTRWMTJINTlWMTBINjFWMThINTlWMTZINTdWMTRaIiAvPjxwYXRoIGZpbGw9IiNmZmNjZDUiIGQ9Ik0zMSAxN1YxM0gzM1YxNUgzNFYxNkgzMlYxN1pNNTcgMTVWMTNINjBWMTdINTlWMTZINTdaIiAvPjxwYXRoIGZpbGw9IiNkY2UyZmYiIGQ9Ik00MiAxNGgzdjNoLTN6TTQ3IDE0aDN2MmgtM3oiIC8+PHBhdGggZmlsbD0iIzI1MjM0MyIgZD0iTTE5IDI3aDR2MmgtNHpNMjMgMjhoNXYyaC01ek0xOCAzNGg1djJoLTV6TTIyIDMzaDZ2MmgtNnoiIC8+PHBhdGggZmlsbD0iI2ZjOTNhNCIgZD0iTTMwIDMwaDd2M2gtN3pNNTMgMzBoNHYzaC00eiIgLz48cGF0aCBmaWxsPSIjZmZjY2Q1IiBkPSJNMzEgMzBoM3YxaC0zek01NCAzMGgzdjFoLTN6IiAvPjxwYXRoIGZpbGw9IiMyNTIzNDMiIGQ9Ik00MCAzMEg0MlYzMkg0NFYzMEg0NlYzMkg0OFYzMEg1MFYzM0g0OFYzNEg0NlYzM0g0NFYzNEg0MlYzM0g0MFoiIC8+PGcgY2xhc3M9Inlhd24iPjxwYXRoIGZpbGw9IiMyNTIzNDMiIGQ9Ik00MSAzMWg3djVoLTF2MWgtNXYtMWgtMXoiLz48cGF0aCBmaWxsPSIjZjg4ZGEwIiBkPSJNNDIgMzRoNXYyaC01eiIvPjwvZz48ZyBjbGFzcz0iZXllIj48cGF0aCBmaWxsPSIjMDgwZDFkIiBkPSJNMzQgMjJIMzlWMjNINDBWMjhIMzlWMjlIMzRWMjhIMzNWMjNIMzRaIiAvPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0zNCAyM2gydjJoLTJ6IiAvPjxwYXRoIGZpbGw9IiM3NTY1YTciIGQ9Ik0zNiAyN2gzdjFoLTN6IiAvPjwvZz48ZyBjbGFzcz0ic3F1aW50Ij48cGF0aCBmaWxsPSIjMjUyMzQzIiBkPSJNMzIgMjZoOXYyaC05ek0zMyAyNWg3djFoLTd6IiAvPjwvZz48cGF0aCBmaWxsPSIjMDgwZDFkIiBkPSJNMzEgNDFINjNWNDhIMzJaIiAvPjxwYXRoIGZpbGw9IiM3MDY0YzIiIGQ9Ik0zNCA0M2gyNXYzaC0yNXoiIC8+PHBhdGggZmlsbD0iI2I2YTZmZiIgZD0iTTM2IDQzaDE4djFoLTE4eiIgLz48cGF0aCBmaWxsPSIjMDgwZDFkIiBkPSJNNDMgNDNoOHY3aC04eiIgLz48cGF0aCBmaWxsPSIjZmZiYTRlIiBkPSJNNDUgNDRoNHY0aC00eiIgLz48cGF0aCBmaWxsPSIjZmZmM2EwIiBkPSJNNDUgNDRoM3YyaC0zeiIgLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyOCAwKSI+PHBhdGggZmlsbD0iIzA4MGQxZCIgZD0iTTAgNTBWNDRIMlY0Mkg0VjQwSDExVjQySDE0VjQ0SDE2VjUwSDE0VjUxSDJWNTBaIiAvPjxwYXRoIGZpbGw9IiNhMmFiZGYiIGQ9Ik0yIDQ4VjQ1SDRWNDNIMTFWNDRIMTNWNDZIMTRWNDhIMTNWNDlIM1Y0OFoiIC8+PHBhdGggZmlsbD0iI2ZmZmFmMiIgZD0iTTIgNDdWNDVINFY0M0gxMVY0NEgxM1Y0N0gxMFY0OEg0VjQ3WiIgLz48cGF0aCBmaWxsPSIjYTJhYmRmIiBkPSJNNSA0NmgxdjJoLTF6TTkgNDZoMXYyaC0xeiIgLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTIgMCkiPjxwYXRoIGZpbGw9IiMwODBkMWQiIGQ9Ik0wIDUwVjQ0SDJWNDJINFY0MEgxMVY0MkgxNFY0NEgxNlY1MEgxNFY1MUgyVjUwWiIgLz48cGF0aCBmaWxsPSIjYTJhYmRmIiBkPSJNMiA0OFY0NUg0VjQzSDExVjQ0SDEzVjQ2SDE0VjQ4SDEzVjQ5SDNWNDhaIiAvPjxwYXRoIGZpbGw9IiNmZmZhZjIiIGQ9Ik0yIDQ3VjQ1SDRWNDNIMTFWNDRIMTNWNDdIMTBWNDhINFY0N1oiIC8+PHBhdGggZmlsbD0iI2EyYWJkZiIgZD0iTTUgNDZoMXYyaC0xek05IDQ2aDF2MmgtMXoiIC8+PC9nPjxwYXRoIGZpbGw9IiMwODBkMWQiIGQ9Ik03MCAzNkg3OFYzOEg4MVY0MEg4M1Y0Mkg4NVY0NEg4N1Y0Nkg4OVY1MUg4N1Y1M0g4NVY1NUg4MFY1M0g3OFY1MUg3NlY0OUg3NFY0N0g3MlY0NUg3MFY0M0g2OFYzOUg3MFoiIC8+PHBhdGggZmlsbD0iIzY2NTU5YiIgZD0iTTcxIDQxSDc1VjM5SDc4VjQxSDgwVjQzSDgyVjQ1SDg0VjQ3SDg2VjUwSDg0VjUySDgxVjUwSDc5VjQ4SDc3VjQ2SDc1VjQ0SDczVjQzSDcxWiIgLz48cGF0aCBmaWxsPSIjYmNhZGZmIiBkPSJNNzUgNDBINzhWNDFIODBWNDNIODJWNDVIODRWNDdIODZWNDlIODNWNDhIODFWNDZINzlWNDRINzdWNDJINzVaIiAvPjxwYXRoIGZpbGw9IiMyNTIzNDMiIGQ9Ik03NCA0M2gydjJoLTJ6TTc2IDQxaDJ2MmgtMnoiIC8+PHBhdGggZmlsbD0iIzA4MGQxZCIgZD0iTTQ2IDI3aDM2djVoLTM2ek00NiAyMmgzNnY1aC0zNnpNNDcgMzJoMzR2M2gtMzR6TTQ3IDE5aDM0djNoLTM0ek00OCAzNWgzMnYyaC0zMnpNNDggMTdoMzJ2MmgtMzJ6TTUwIDM3aDI4djJoLTI4ek01MCAxNWgyOHYyaC0yOHpNNTIgMzloMjR2MmgtMjR6TTUyIDEzaDI0djJoLTI0ek01NCA0MWgyMHYyaC0yMHpNNTQgMTFoMjB2MmgtMjB6TTU2IDQzaDE2djFoLTE2ek01NiAxMGgxNnYxaC0xNnpNNTkgNDRoMTB2MWgtMTB6TTU5IDloMTB2MWgtMTB6IiAvPjxwYXRoIGZpbGw9IiM1NzhkOWMiIGQ9Ik00OSAyN2gzMHY1aC0zMHpNNDkgMjJoMzB2NWgtMzB6TTUwIDMyaDI4djJoLTI4ek01MCAyMGgyOHYyaC0yOHpNNTEgMzRoMjZ2MmgtMjZ6TTUxIDE4aDI2djJoLTI2ek01MyAzNmgyMnYyaC0yMnpNNTMgMTZoMjJ2MmgtMjJ6TTU1IDM4aDE4djJoLTE4ek01NSAxNGgxOHYyaC0xOHpNNTcgNDBoMTR2MWgtMTR6TTU3IDEzaDE0djFoLTE0ek01OSA0MWgxMHYxaC0xMHpNNTkgMTJoMTB2MWgtMTB6IiAvPjxwYXRoIGZpbGw9IiM5Y2Y5ZDgiIGQ9Ik01MCAyN2gyOHY0aC0yOHpNNTAgMjNoMjh2NGgtMjh6TTUxIDMxaDI2djNoLTI2ek01MSAyMGgyNnYzaC0yNnpNNTIgMzRoMjR2MmgtMjR6TTUyIDE4aDI0djJoLTI0ek01NCAzNmgyMHYyaC0yMHpNNTQgMTZoMjB2MmgtMjB6TTU2IDM4aDE2djJoLTE2ek01NiAxNGgxNnYyaC0xNnpNNTkgNDBoMTB2MWgtMTB6TTU5IDEzaDEwdjFoLTEweiIgLz48cGF0aCBmaWxsPSIjZWRmZmZkIiBkPSJNNTAgMjRWMjFINTFWMTlINTNWMTdINTVWMTVINThWMTRINjFWMTNINjlWMTRINzFWMTZINTdWMThINTVWMjBINTNWMjNINTJWMjZINTBaIiAvPjxwYXRoIGZpbGw9IiMwZDE4MzAiIGQ9Ik01MiAyN2gyNHY0aC0yNHpNNTIgMjNoMjR2NGgtMjR6TTUzIDMxaDIydjJoLTIyek01MyAyMWgyMnYyaC0yMnpNNTQgMzNoMjB2MmgtMjB6TTU0IDE5aDIwdjJoLTIwek01NiAzNWgxNnYyaC0xNnpNNTYgMTdoMTZ2MmgtMTZ6TTU4IDM3aDEydjFoLTEyek01OCAxNmgxMnYxaC0xMnpNNjAgMzhoOHYxaC04ek02MCAxNWg4djFoLTh6IiAvPjxwYXRoIGZpbGw9IiMyMDQ5NWEiIGQ9Ik01NCAyN2gyMHY0aC0yMHpNNTQgMjNoMjB2NGgtMjB6TTU1IDMxaDE4djJoLTE4ek01NSAyMWgxOHYyaC0xOHpNNTYgMzNoMTZ2MWgtMTZ6TTU2IDIwaDE2djFoLTE2ek01NyAzNGgxNHYxaC0xNHpNNTcgMTloMTR2MWgtMTR6TTU4IDM1aDEydjFoLTEyek01OCAxOGgxMnYxaC0xMnpNNjAgMzZoOHYxaC04ek02MCAxN2g4djFoLTh6IiAvPjxwYXRoIGZpbGw9IiMxNTMzNDQiIGQ9Ik01NCAyOUg1N1YyN0g1OVYyNUg2MVYyM0g2NFYyMUg2NlYxOUg3MFYyMEg3MlYyM0g3NFYzMUg3M1YzM0g3MlYzNEg3MVYzNUg3MFYzNkg2OFYzN0g2MFYzNkg1OFYzNUg1NlYzM0g1NVYzMUg1NFoiIC8+PHBhdGggZmlsbD0iIzg3ZWFkZCIgZD0iTTU1IDI2VjIzSDU2VjIxSDU4VjIwSDU5VjE5SDYyVjIxSDYwVjIySDU4VjI0SDU3VjI2WiIgLz48cGF0aCBmaWxsPSIjNmJmY2FjIiBkPSJNNjIgMjBoNXY1aC01ek02MiAyN2g1djVoLTV6TTY0IDMxaDN2MmgtM3pNNjIgMzNoM3YyaC0zek02MCAzNGgzdjJoLTN6IiAvPjxwYXRoIGZpbGw9IiNjM2ZmZTEiIGQ9Ik02MiAyMGg1djFoLTV6TTYyIDI3aDV2MWgtNXoiIC8+PC9zdmc+\"/>\n\u003ctext class=\"brandName\" x=\"108\" y=\"46\" fill=\"var(--navy)\" font-size=\"40\" font-family=\"Gmarket Sans\" font-weight=\"700\" letter-spacing=\"-.03em\">쉬어가\u003ctspan fill=\"var(--navy)\">;\u003c/tspan> 놀다가\u003c/text>\u003c/g>\n\u003cg id=\"expand\">\u003cpath d=\"M9 4H4v8m11-5h5v8m0 6v8h-5m-6 0H4v-5\" transform=\"translate(0 0) scale(1)\" stroke=\"var(--navy)\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/>\u003c/g>\n\u003cg id=\"shrink\">\u003cpath d=\"M3 9h6V3m6 0v8h6M3 15h6v8m6 0v-6h6\" fill=\"none\" stroke=\"var(--navy)\" stroke-width=\"2\" stroke-linecap=\"round\"/>\u003c/g>\u003c/defs>\n\u003cg id=\"pin\" data-size=\"454 621\" transform=\"translate(2095 1274)\" inkscape:groupmode=\"layer\" inkscape:label=\"pin\">\n\u003crect x=\"0\" y=\"0\" width=\"454\" height=\"621\" rx=\"28\" fill=\"var(--paper)\" stroke=\"none\"/>\n\u003ctext x=\"32\" y=\"60\" text-anchor=\"start\" font-size=\"27\" class=\"heading\" font-weight=\"700\" fill=\"var(--navy)\">관리자 번호\u003c/text>\n\u003cg transform=\"translate(374 26)\" data-do=\"back\" role=\"button\" tabindex=\"0\" aria-label=\"닫기\">\u003ccircle cx=\"24\" cy=\"24\" r=\"24\" fill=\"var(--bg)\"/>\u003cpath d=\"M5 5l14 14M5 19L19 5\" transform=\"translate(12.72 12.72) scale(0.94)\" stroke=\"var(--navy)\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/>\u003c/g>\u003crect x=\"32\" y=\"101\" width=\"390\" height=\"68\" rx=\"16\" fill=\"var(--bg)\" stroke=\"none\"/>\n\u003ctext x=\"227\" y=\"144\" text-anchor=\"middle\" font-size=\"21\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"dots\"/>\n\u003ctext x=\"227\" y=\"201\" text-anchor=\"middle\" font-size=\"17\" class=\"copy\" font-weight=\"600\" fill=\"var(--danger)\" data-slot=\"error\"/>\n\u003cg transform=\"translate(32 224)\" data-do=\"digit:1\" role=\"button\" tabindex=\"0\" aria-label=\"1\">\u003crect x=\"0\" y=\"0\" width=\"122\" height=\"61\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"61\" y=\"39.25\" text-anchor=\"middle\" font-size=\"25\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">1\u003c/text>\u003c/g>\n\u003cg transform=\"translate(166 224)\" data-do=\"digit:2\" role=\"button\" tabindex=\"0\" aria-label=\"2\">\u003crect x=\"0\" y=\"0\" width=\"122\" height=\"61\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"61\" y=\"39.25\" text-anchor=\"middle\" font-size=\"25\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">2\u003c/text>\u003c/g>\n\u003cg transform=\"translate(300 224)\" data-do=\"digit:3\" role=\"button\" tabindex=\"0\" aria-label=\"3\">\u003crect x=\"0\" y=\"0\" width=\"122\" height=\"61\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"61\" y=\"39.25\" text-anchor=\"middle\" font-size=\"25\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">3\u003c/text>\u003c/g>\n\u003cg transform=\"translate(32 295)\" data-do=\"digit:4\" role=\"button\" tabindex=\"0\" aria-label=\"4\">\u003crect x=\"0\" y=\"0\" width=\"122\" height=\"61\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"61\" y=\"39.25\" text-anchor=\"middle\" font-size=\"25\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">4\u003c/text>\u003c/g>\n\u003cg transform=\"translate(166 295)\" data-do=\"digit:5\" role=\"button\" tabindex=\"0\" aria-label=\"5\">\u003crect x=\"0\" y=\"0\" width=\"122\" height=\"61\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"61\" y=\"39.25\" text-anchor=\"middle\" font-size=\"25\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">5\u003c/text>\u003c/g>\n\u003cg transform=\"translate(300 295)\" data-do=\"digit:6\" role=\"button\" tabindex=\"0\" aria-label=\"6\">\u003crect x=\"0\" y=\"0\" width=\"122\" height=\"61\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"61\" y=\"39.25\" text-anchor=\"middle\" font-size=\"25\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">6\u003c/text>\u003c/g>\n\u003cg transform=\"translate(32 366)\" data-do=\"digit:7\" role=\"button\" tabindex=\"0\" aria-label=\"7\">\u003crect x=\"0\" y=\"0\" width=\"122\" height=\"61\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"61\" y=\"39.25\" text-anchor=\"middle\" font-size=\"25\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">7\u003c/text>\u003c/g>\n\u003cg transform=\"translate(166 366)\" data-do=\"digit:8\" role=\"button\" tabindex=\"0\" aria-label=\"8\">\u003crect x=\"0\" y=\"0\" width=\"122\" height=\"61\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"61\" y=\"39.25\" text-anchor=\"middle\" font-size=\"25\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">8\u003c/text>\u003c/g>\n\u003cg transform=\"translate(300 366)\" data-do=\"digit:9\" role=\"button\" tabindex=\"0\" aria-label=\"9\">\u003crect x=\"0\" y=\"0\" width=\"122\" height=\"61\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"61\" y=\"39.25\" text-anchor=\"middle\" font-size=\"25\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">9\u003c/text>\u003c/g>\n\u003cg transform=\"translate(32 437)\" data-do=\"erase\" role=\"button\" tabindex=\"0\" aria-label=\"지우기\">\u003crect x=\"0\" y=\"0\" width=\"122\" height=\"61\" rx=\"15\" fill=\"var(--bg)\" stroke=\"none\" data-slot=\"face\"/>\n\u003ctext x=\"61\" y=\"37.15\" text-anchor=\"middle\" font-size=\"19\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">지우기\u003c/text>\u003c/g>\n\u003cg transform=\"translate(166 437)\" data-do=\"digit:0\" role=\"button\" tabindex=\"0\" aria-label=\"0\">\u003crect x=\"0\" y=\"0\" width=\"122\" height=\"61\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"61\" y=\"39.25\" text-anchor=\"middle\" font-size=\"25\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">0\u003c/text>\u003c/g>\n\u003cg transform=\"translate(300 437)\" data-do=\"undo\" role=\"button\" tabindex=\"0\" aria-label=\"한 자리 지우기\">\u003crect x=\"0\" y=\"0\" width=\"122\" height=\"61\" rx=\"15\" fill=\"var(--bg)\" stroke=\"none\"/>\u003cpath d=\"M9 3h12v18H9L1 12Zm3 6 6 6m0-6-6 6\" transform=\"translate(49 18) scale(1)\" stroke=\"var(--navy)\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/>\u003c/g>\n\u003cg transform=\"translate(32 525)\" data-do=\"login\" role=\"button\" tabindex=\"0\" aria-label=\"확인\">\u003crect x=\"0\" y=\"0\" width=\"390\" height=\"65\" rx=\"17\" fill=\"var(--cta)\" stroke=\"none\" data-slot=\"face\"/>\n\u003ctext x=\"195\" y=\"40.2\" text-anchor=\"middle\" font-size=\"22\" class=\"copy\" font-weight=\"600\" fill=\"var(--paper)\" data-slot=\"submit\">확인\u003c/text>\u003c/g>\n\u003c/g>\n\u003cg id=\"settings\" data-size=\"536 549\" transform=\"translate(35 1950)\" inkscape:groupmode=\"layer\" inkscape:label=\"settings\">\n\u003crect x=\"0\" y=\"0\" width=\"536\" height=\"549\" rx=\"26\" fill=\"var(--paper)\" stroke=\"none\"/>\n\u003ctext x=\"32\" y=\"61\" text-anchor=\"start\" font-size=\"28\" class=\"heading\" font-weight=\"700\" fill=\"var(--navy)\">주문 기기 변경\u003c/text>\n\u003cg transform=\"translate(456 26)\" data-do=\"back\" role=\"button\" tabindex=\"0\" aria-label=\"닫기\">\u003ccircle cx=\"24\" cy=\"24\" r=\"24\" fill=\"var(--bg)\"/>\u003cpath d=\"M5 5l14 14M5 19L19 5\" transform=\"translate(12.72 12.72) scale(0.94)\" stroke=\"var(--navy)\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/>\u003c/g>\n\u003ctext x=\"32\" y=\"120\" text-anchor=\"start\" font-size=\"20\" class=\"copy\" font-weight=\"600\" fill=\"var(--muted)\">테이블 번호\u003c/text>\n\u003cg transform=\"translate(32 143)\" data-do=\"assign:01\" role=\"button\" tabindex=\"0\" aria-label=\"1번\">\u003crect x=\"0\" y=\"0\" width=\"109\" height=\"70\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"54.5\" y=\"43.05\" text-anchor=\"middle\" font-size=\"23\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">1번\u003c/text>\u003c/g>\n\u003cg transform=\"translate(153 143)\" data-do=\"assign:02\" role=\"button\" tabindex=\"0\" aria-label=\"2번\">\u003crect x=\"0\" y=\"0\" width=\"109\" height=\"70\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"54.5\" y=\"43.05\" text-anchor=\"middle\" font-size=\"23\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">2번\u003c/text>\u003c/g>\n\u003cg transform=\"translate(274 143)\" data-do=\"assign:03\" role=\"button\" tabindex=\"0\" aria-label=\"3번\">\u003crect x=\"0\" y=\"0\" width=\"109\" height=\"70\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"54.5\" y=\"43.05\" text-anchor=\"middle\" font-size=\"23\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">3번\u003c/text>\u003c/g>\n\u003cg transform=\"translate(395 143)\" data-do=\"assign:04\" role=\"button\" tabindex=\"0\" aria-label=\"4번\">\u003crect x=\"0\" y=\"0\" width=\"109\" height=\"70\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"54.5\" y=\"43.05\" text-anchor=\"middle\" font-size=\"23\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">4번\u003c/text>\u003c/g>\n\u003cg transform=\"translate(32 225)\" data-do=\"assign:05\" role=\"button\" tabindex=\"0\" aria-label=\"5번\">\u003crect x=\"0\" y=\"0\" width=\"109\" height=\"70\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"54.5\" y=\"43.05\" text-anchor=\"middle\" font-size=\"23\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">5번\u003c/text>\u003c/g>\n\u003cg transform=\"translate(153 225)\" data-do=\"assign:06\" role=\"button\" tabindex=\"0\" aria-label=\"6번\">\u003crect x=\"0\" y=\"0\" width=\"109\" height=\"70\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"54.5\" y=\"43.05\" text-anchor=\"middle\" font-size=\"23\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">6번\u003c/text>\u003c/g>\n\u003cg transform=\"translate(274 225)\" data-do=\"assign:07\" role=\"button\" tabindex=\"0\" aria-label=\"7번\">\u003crect x=\"0\" y=\"0\" width=\"109\" height=\"70\" rx=\"15\" fill=\"var(--paper)\" stroke=\"var(--line)\" data-slot=\"face\"/>\n\u003ctext x=\"54.5\" y=\"43.05\" text-anchor=\"middle\" font-size=\"23\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">7번\u003c/text>\u003c/g>\n\u003cg transform=\"translate(395 225)\" data-do=\"full\" role=\"button\" tabindex=\"0\" aria-label=\"전체 화면 전환\">\u003crect x=\"0\" y=\"0\" width=\"109\" height=\"70\" rx=\"15\" fill=\"var(--bg)\" stroke=\"none\"/>\u003cpath d=\"M9 4H4v8m11-5h5v8m0 6v8h-5m-6 0H4v-5\" transform=\"translate(42.5 9.5) scale(0.9583333333333334)\" stroke=\"var(--navy)\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/>\n\u003ctext x=\"54\" y=\"54\" text-anchor=\"middle\" font-size=\"15\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"fullText\">전체화면\u003c/text>\u003c/g>\n\u003ctext x=\"268\" y=\"329\" text-anchor=\"middle\" font-size=\"16\" class=\"copy\" font-weight=\"600\" fill=\"var(--danger)\" data-slot=\"error\"/>\n\u003cg transform=\"translate(32 353)\" data-do=\"kitchen\" role=\"button\" tabindex=\"0\" aria-label=\"제조 화면\">\u003crect x=\"0\" y=\"0\" width=\"472\" height=\"74\" rx=\"16\" fill=\"var(--navy)\" stroke=\"none\"/>\u003cpath d=\"M3 18h18M2 21h20M4 15a8 8 0 0 1 16 0M12 7V4m-2 0h4\" transform=\"translate(25 21) scale(1.25)\" stroke=\"var(--paper)\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/>\n\u003ctext x=\"72\" y=\"45\" text-anchor=\"start\" font-size=\"23\" class=\"copy\" font-weight=\"600\" fill=\"var(--paper)\">제조 화면\u003c/text>\u003cpath d=\"M9 6l6 6-6 6\" transform=\"translate(420 26) scale(0.9166666666666666)\" stroke=\"var(--paper)\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/>\u003c/g>\n\u003cg transform=\"translate(32 448)\" data-do=\"lock\" role=\"button\" tabindex=\"0\" aria-label=\"기기 잠금\">\u003crect x=\"0\" y=\"0\" width=\"472\" height=\"65\" rx=\"15\" fill=\"var(--bg)\" stroke=\"none\" data-slot=\"face\"/>\n\u003ctext x=\"236\" y=\"39.5\" text-anchor=\"middle\" font-size=\"20\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">기기 잠금\u003c/text>\u003c/g>\n\u003c/g>\n\u003cg id=\"dialog\" data-size=\"512 281\" transform=\"translate(608 1950)\" inkscape:groupmode=\"layer\" inkscape:label=\"dialog\">\n\u003crect x=\"0\" y=\"0\" width=\"512\" height=\"281\" rx=\"26\" fill=\"var(--paper)\" stroke=\"none\"/>\n\u003ctext x=\"256\" y=\"74\" text-anchor=\"middle\" font-size=\"26\" class=\"heading\" font-weight=\"700\" fill=\"var(--navy)\" data-slot=\"title\">기기 연결\u003c/text>\n\u003ctext x=\"256\" y=\"128\" text-anchor=\"middle\" font-size=\"18\" class=\"copy\" font-weight=\"400\" fill=\"var(--muted)\" data-slot=\"info\"/>\n\u003cg transform=\"translate(30 184)\" data-do=\"back\" role=\"button\" tabindex=\"0\" aria-label=\"돌아가기\">\u003crect x=\"0\" y=\"0\" width=\"169\" height=\"63\" rx=\"15\" fill=\"var(--bg)\" stroke=\"none\" data-slot=\"face\"/>\n\u003ctext x=\"84.5\" y=\"38.85\" text-anchor=\"middle\" font-size=\"21\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">돌아가기\u003c/text>\u003c/g>\n\u003cg transform=\"translate(212 184)\" data-do=\"ok\" role=\"button\" tabindex=\"0\" aria-label=\"확인\">\u003crect x=\"0\" y=\"0\" width=\"270\" height=\"63\" rx=\"16\" fill=\"var(--cta)\" stroke=\"none\" data-slot=\"face\"/>\n\u003ctext x=\"135\" y=\"38.85\" text-anchor=\"middle\" font-size=\"21\" class=\"copy\" font-weight=\"600\" fill=\"var(--paper)\" data-slot=\"submit\">확인\u003c/text>\u003c/g>\n\u003c/g>\n\u003cg id=\"gate\" data-size=\"546 404\" transform=\"translate(1157 1950)\" inkscape:groupmode=\"layer\" inkscape:label=\"gate\">\n\u003crect x=\"0\" y=\"0\" width=\"546\" height=\"404\" rx=\"28\" fill=\"var(--paper)\" stroke=\"var(--line)\"/>\u003cimage x=\"178\" y=\"31\" width=\"190\" height=\"115.2127659574468\" xlink:href=\"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGNsYXNzPSJraXR0eSIgdmlld0JveD0iMCAwIDk0IDU3IiBzaGFwZS1yZW5kZXJpbmc9ImNyaXNwRWRnZXMiIHJvbGU9ImltZyI+PHRpdGxlPu2DkOyglSDrgpjruYQ8L3RpdGxlPjxzdHlsZT4uc3F1aW50LC55YXdue29wYWNpdHk6MH08L3N0eWxlPjxwYXRoIGZpbGw9IiMwODBkMTgiIGQ9Ik0xMiA0OUg3OVY1MEg4NVY1Mkg3NlY1M0gyNVY1MkgxM1Y1MUg5VjUwSDEyWiIgLz48ZyBjbGFzcz0idGFpbCI+PHBhdGggZmlsbD0iIzA4MGQxZCIgZD0iTTMzIDQzSDE2VjQySDExVjQwSDhWMzdINlYzNEg0VjI0SDZWMjFIOVYxOUgxNVYyMUgxOFYyNEgyMFYzMUgyM1YzM0gzM1oiIC8+PHBhdGggZmlsbD0iI2EyYWJkZiIgZD0iTTMwIDQwSDE2VjM5SDEyVjM3SDEwVjM0SDhWMzJIN1YyNUg5VjIzSDE1VjI1SDE3VjMySDIwVjM2SDMwWiIgLz48cGF0aCBmaWxsPSIjZmZmYWYyIiBkPSJNOCAzMlYyNEgxMFYyMkgxNFYyNEgxNlYzMUgxM1YzM0gxMFYzNUg5VjMyWiIgLz48cGF0aCBmaWxsPSIjZGNlMmZmIiBkPSJNNyAyNUg5VjMwSDEyVjMySDEwVjM0SDlWMzJIN1oiIC8+PC9nPjxwYXRoIGZpbGw9IiMwODBkMWQiIGQ9Ik0yMCA0NkgxOFY0M0gxNlYzNkgxOFYzMkgyMFYyOUgyNFYyN0gzMVYyNkg0OFY1MEgyMVY0OEgyMFoiIC8+PHBhdGggZmlsbD0iI2EyYWJkZiIgZD0iTTIwIDQySDE5VjM2SDIxVjMySDI0VjMwSDM2VjQ3SDIzVjQ1SDIwWiIgLz48cGF0aCBmaWxsPSIjZGNlMmZmIiBkPSJNMTkgNDBWMzZIMjFWMzNIMjNWMzFIMjZWMjlIMzZWNDNIMjNWNDFIMjFWNDBaIiAvPjxwYXRoIGZpbGw9IiNmZmZhZjIiIGQ9Ik0yMSAzNlYzM0gyNFYzMUgyNlYyOUgzNVYzOUgyNFYzN0gyMlYzNloiIC8+PHBhdGggZmlsbD0iIzA4MGQxZCIgZD0iTTMyIDQ0VjQySDI4VjQwSDI1VjM3SDIzVjMzSDIxVjIzSDIzVjE5SDI1VjhIMjZWNUgyOFYzSDM0VjVIMzdWN0g0MFY5SDUyVjdINTVWNUg1OFYzSDY0VjVINjZWOEg2N1YyMEg2OVYzNUg2NFY0MUg2MFY0NVoiIC8+PHBhdGggZmlsbD0iI2EyYWJkZiIgZD0iTTMxIDQwVjM4SDI3VjM1SDI1VjMySDI0VjI0SDI2VjIwSDI4VjhIMzBWNkgzM1Y4SDM2VjEwSDM5VjEySDUzVjEwSDU2VjhINTlWNkg2M1Y5SDY0VjIwSDY2VjM0SDYyVjM4SDU5VjQxSDM0VjQwWiIgLz48cGF0aCBmaWxsPSIjZGNlMmZmIiBkPSJNMjcgMzVWMzNIMjVWMjVIMjZWMjBIMjhWOEgzMFY2SDMzVjhIMzZWMTBIMzlWMTJINTNWMTBINTZWOEg1OVY2SDYzVjlINjRWMjBINjZWMzRINjFWMzhINTdWNDBIMzNWMzhIMzBWMzVaIiAvPjxwYXRoIGZpbGw9IiNmZmZhZjIiIGQ9Ik0yNyAzMlYyMUgyOVY4SDMwVjZIMzNWOEgzNlYxMEgzOVYxMkg1M1YxMEg1NlY4SDU5VjZINjJWMTBINjNWMThINjRWMzJINjFWMzVINTZWMzhIMzdWMzdIMzJWMzVIMjlWMzJaIiAvPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0yOSAxOVY4SDMwVjZIMzNWOEgzMVYxOEgzMFYxOVpNMzkgMTJINTNWMTRIMzlaIiAvPjxwYXRoIGZpbGw9IiNmYzkzYTQiIGQ9Ik0zMSAxN1YxMEgzM1YxMkgzNlYxNEgzNFYxNkgzMlYxN1pNNTYgMTRWMTJINTlWMTBINjFWMThINTlWMTZINTdWMTRaIiAvPjxwYXRoIGZpbGw9IiNmZmNjZDUiIGQ9Ik0zMSAxN1YxM0gzM1YxNUgzNFYxNkgzMlYxN1pNNTcgMTVWMTNINjBWMTdINTlWMTZINTdaIiAvPjxwYXRoIGZpbGw9IiNkY2UyZmYiIGQ9Ik00MiAxNGgzdjNoLTN6TTQ3IDE0aDN2MmgtM3oiIC8+PHBhdGggZmlsbD0iIzI1MjM0MyIgZD0iTTE5IDI3aDR2MmgtNHpNMjMgMjhoNXYyaC01ek0xOCAzNGg1djJoLTV6TTIyIDMzaDZ2MmgtNnoiIC8+PHBhdGggZmlsbD0iI2ZjOTNhNCIgZD0iTTMwIDMwaDd2M2gtN3pNNTMgMzBoNHYzaC00eiIgLz48cGF0aCBmaWxsPSIjZmZjY2Q1IiBkPSJNMzEgMzBoM3YxaC0zek01NCAzMGgzdjFoLTN6IiAvPjxwYXRoIGZpbGw9IiMyNTIzNDMiIGQ9Ik00MCAzMEg0MlYzMkg0NFYzMEg0NlYzMkg0OFYzMEg1MFYzM0g0OFYzNEg0NlYzM0g0NFYzNEg0MlYzM0g0MFoiIC8+PGcgY2xhc3M9Inlhd24iPjxwYXRoIGZpbGw9IiMyNTIzNDMiIGQ9Ik00MSAzMWg3djVoLTF2MWgtNXYtMWgtMXoiLz48cGF0aCBmaWxsPSIjZjg4ZGEwIiBkPSJNNDIgMzRoNXYyaC01eiIvPjwvZz48ZyBjbGFzcz0iZXllIj48cGF0aCBmaWxsPSIjMDgwZDFkIiBkPSJNMzQgMjJIMzlWMjNINDBWMjhIMzlWMjlIMzRWMjhIMzNWMjNIMzRaIiAvPjxwYXRoIGZpbGw9IiNmZmZmZmYiIGQ9Ik0zNCAyM2gydjJoLTJ6IiAvPjxwYXRoIGZpbGw9IiM3NTY1YTciIGQ9Ik0zNiAyN2gzdjFoLTN6IiAvPjwvZz48ZyBjbGFzcz0ic3F1aW50Ij48cGF0aCBmaWxsPSIjMjUyMzQzIiBkPSJNMzIgMjZoOXYyaC05ek0zMyAyNWg3djFoLTd6IiAvPjwvZz48cGF0aCBmaWxsPSIjMDgwZDFkIiBkPSJNMzEgNDFINjNWNDhIMzJaIiAvPjxwYXRoIGZpbGw9IiM3MDY0YzIiIGQ9Ik0zNCA0M2gyNXYzaC0yNXoiIC8+PHBhdGggZmlsbD0iI2I2YTZmZiIgZD0iTTM2IDQzaDE4djFoLTE4eiIgLz48cGF0aCBmaWxsPSIjMDgwZDFkIiBkPSJNNDMgNDNoOHY3aC04eiIgLz48cGF0aCBmaWxsPSIjZmZiYTRlIiBkPSJNNDUgNDRoNHY0aC00eiIgLz48cGF0aCBmaWxsPSIjZmZmM2EwIiBkPSJNNDUgNDRoM3YyaC0zeiIgLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgyOCAwKSI+PHBhdGggZmlsbD0iIzA4MGQxZCIgZD0iTTAgNTBWNDRIMlY0Mkg0VjQwSDExVjQySDE0VjQ0SDE2VjUwSDE0VjUxSDJWNTBaIiAvPjxwYXRoIGZpbGw9IiNhMmFiZGYiIGQ9Ik0yIDQ4VjQ1SDRWNDNIMTFWNDRIMTNWNDZIMTRWNDhIMTNWNDlIM1Y0OFoiIC8+PHBhdGggZmlsbD0iI2ZmZmFmMiIgZD0iTTIgNDdWNDVINFY0M0gxMVY0NEgxM1Y0N0gxMFY0OEg0VjQ3WiIgLz48cGF0aCBmaWxsPSIjYTJhYmRmIiBkPSJNNSA0NmgxdjJoLTF6TTkgNDZoMXYyaC0xeiIgLz48L2c+PGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoNTIgMCkiPjxwYXRoIGZpbGw9IiMwODBkMWQiIGQ9Ik0wIDUwVjQ0SDJWNDJINFY0MEgxMVY0MkgxNFY0NEgxNlY1MEgxNFY1MUgyVjUwWiIgLz48cGF0aCBmaWxsPSIjYTJhYmRmIiBkPSJNMiA0OFY0NUg0VjQzSDExVjQ0SDEzVjQ2SDE0VjQ4SDEzVjQ5SDNWNDhaIiAvPjxwYXRoIGZpbGw9IiNmZmZhZjIiIGQ9Ik0yIDQ3VjQ1SDRWNDNIMTFWNDRIMTNWNDdIMTBWNDhINFY0N1oiIC8+PHBhdGggZmlsbD0iI2EyYWJkZiIgZD0iTTUgNDZoMXYyaC0xek05IDQ2aDF2MmgtMXoiIC8+PC9nPjxwYXRoIGZpbGw9IiMwODBkMWQiIGQ9Ik03MCAzNkg3OFYzOEg4MVY0MEg4M1Y0Mkg4NVY0NEg4N1Y0Nkg4OVY1MUg4N1Y1M0g4NVY1NUg4MFY1M0g3OFY1MUg3NlY0OUg3NFY0N0g3MlY0NUg3MFY0M0g2OFYzOUg3MFoiIC8+PHBhdGggZmlsbD0iIzY2NTU5YiIgZD0iTTcxIDQxSDc1VjM5SDc4VjQxSDgwVjQzSDgyVjQ1SDg0VjQ3SDg2VjUwSDg0VjUySDgxVjUwSDc5VjQ4SDc3VjQ2SDc1VjQ0SDczVjQzSDcxWiIgLz48cGF0aCBmaWxsPSIjYmNhZGZmIiBkPSJNNzUgNDBINzhWNDFIODBWNDNIODJWNDVIODRWNDdIODZWNDlIODNWNDhIODFWNDZINzlWNDRINzdWNDJINzVaIiAvPjxwYXRoIGZpbGw9IiMyNTIzNDMiIGQ9Ik03NCA0M2gydjJoLTJ6TTc2IDQxaDJ2MmgtMnoiIC8+PHBhdGggZmlsbD0iIzA4MGQxZCIgZD0iTTQ2IDI3aDM2djVoLTM2ek00NiAyMmgzNnY1aC0zNnpNNDcgMzJoMzR2M2gtMzR6TTQ3IDE5aDM0djNoLTM0ek00OCAzNWgzMnYyaC0zMnpNNDggMTdoMzJ2MmgtMzJ6TTUwIDM3aDI4djJoLTI4ek01MCAxNWgyOHYyaC0yOHpNNTIgMzloMjR2MmgtMjR6TTUyIDEzaDI0djJoLTI0ek01NCA0MWgyMHYyaC0yMHpNNTQgMTFoMjB2MmgtMjB6TTU2IDQzaDE2djFoLTE2ek01NiAxMGgxNnYxaC0xNnpNNTkgNDRoMTB2MWgtMTB6TTU5IDloMTB2MWgtMTB6IiAvPjxwYXRoIGZpbGw9IiM1NzhkOWMiIGQ9Ik00OSAyN2gzMHY1aC0zMHpNNDkgMjJoMzB2NWgtMzB6TTUwIDMyaDI4djJoLTI4ek01MCAyMGgyOHYyaC0yOHpNNTEgMzRoMjZ2MmgtMjZ6TTUxIDE4aDI2djJoLTI2ek01MyAzNmgyMnYyaC0yMnpNNTMgMTZoMjJ2MmgtMjJ6TTU1IDM4aDE4djJoLTE4ek01NSAxNGgxOHYyaC0xOHpNNTcgNDBoMTR2MWgtMTR6TTU3IDEzaDE0djFoLTE0ek01OSA0MWgxMHYxaC0xMHpNNTkgMTJoMTB2MWgtMTB6IiAvPjxwYXRoIGZpbGw9IiM5Y2Y5ZDgiIGQ9Ik01MCAyN2gyOHY0aC0yOHpNNTAgMjNoMjh2NGgtMjh6TTUxIDMxaDI2djNoLTI2ek01MSAyMGgyNnYzaC0yNnpNNTIgMzRoMjR2MmgtMjR6TTUyIDE4aDI0djJoLTI0ek01NCAzNmgyMHYyaC0yMHpNNTQgMTZoMjB2MmgtMjB6TTU2IDM4aDE2djJoLTE2ek01NiAxNGgxNnYyaC0xNnpNNTkgNDBoMTB2MWgtMTB6TTU5IDEzaDEwdjFoLTEweiIgLz48cGF0aCBmaWxsPSIjZWRmZmZkIiBkPSJNNTAgMjRWMjFINTFWMTlINTNWMTdINTVWMTVINThWMTRINjFWMTNINjlWMTRINzFWMTZINTdWMThINTVWMjBINTNWMjNINTJWMjZINTBaIiAvPjxwYXRoIGZpbGw9IiMwZDE4MzAiIGQ9Ik01MiAyN2gyNHY0aC0yNHpNNTIgMjNoMjR2NGgtMjR6TTUzIDMxaDIydjJoLTIyek01MyAyMWgyMnYyaC0yMnpNNTQgMzNoMjB2MmgtMjB6TTU0IDE5aDIwdjJoLTIwek01NiAzNWgxNnYyaC0xNnpNNTYgMTdoMTZ2MmgtMTZ6TTU4IDM3aDEydjFoLTEyek01OCAxNmgxMnYxaC0xMnpNNjAgMzhoOHYxaC04ek02MCAxNWg4djFoLTh6IiAvPjxwYXRoIGZpbGw9IiMyMDQ5NWEiIGQ9Ik01NCAyN2gyMHY0aC0yMHpNNTQgMjNoMjB2NGgtMjB6TTU1IDMxaDE4djJoLTE4ek01NSAyMWgxOHYyaC0xOHpNNTYgMzNoMTZ2MWgtMTZ6TTU2IDIwaDE2djFoLTE2ek01NyAzNGgxNHYxaC0xNHpNNTcgMTloMTR2MWgtMTR6TTU4IDM1aDEydjFoLTEyek01OCAxOGgxMnYxaC0xMnpNNjAgMzZoOHYxaC04ek02MCAxN2g4djFoLTh6IiAvPjxwYXRoIGZpbGw9IiMxNTMzNDQiIGQ9Ik01NCAyOUg1N1YyN0g1OVYyNUg2MVYyM0g2NFYyMUg2NlYxOUg3MFYyMEg3MlYyM0g3NFYzMUg3M1YzM0g3MlYzNEg3MVYzNUg3MFYzNkg2OFYzN0g2MFYzNkg1OFYzNUg1NlYzM0g1NVYzMUg1NFoiIC8+PHBhdGggZmlsbD0iIzg3ZWFkZCIgZD0iTTU1IDI2VjIzSDU2VjIxSDU4VjIwSDU5VjE5SDYyVjIxSDYwVjIySDU4VjI0SDU3VjI2WiIgLz48cGF0aCBmaWxsPSIjNmJmY2FjIiBkPSJNNjIgMjBoNXY1aC01ek02MiAyN2g1djVoLTV6TTY0IDMxaDN2MmgtM3pNNjIgMzNoM3YyaC0zek02MCAzNGgzdjJoLTN6IiAvPjxwYXRoIGZpbGw9IiNjM2ZmZTEiIGQ9Ik02MiAyMGg1djFoLTV6TTYyIDI3aDV2MWgtNXoiIC8+PC9zdmc+\"/>\n\u003ctext x=\"273\" y=\"208\" text-anchor=\"middle\" font-size=\"29\" class=\"heading\" font-weight=\"700\" fill=\"var(--navy)\" data-slot=\"title\">주문 기기 설정\u003c/text>\n\u003ctext x=\"273\" y=\"258\" text-anchor=\"middle\" font-size=\"18\" class=\"copy\" font-weight=\"400\" fill=\"var(--muted)\" data-slot=\"info\"/>\n\u003cg transform=\"translate(39 307)\" data-do=\"settings\" role=\"button\" tabindex=\"0\" aria-label=\"관리자 번호 입력\">\u003crect x=\"0\" y=\"0\" width=\"468\" height=\"65\" rx=\"17\" fill=\"var(--navy)\" stroke=\"none\" data-slot=\"face\"/>\n\u003ctext x=\"234\" y=\"40.2\" text-anchor=\"middle\" font-size=\"22\" class=\"copy\" font-weight=\"600\" fill=\"var(--paper)\" data-slot=\"submit\">관리자 번호 입력\u003c/text>\u003c/g>\n\u003c/g>\n\u003cg id=\"toast\" data-size=\"530 68\" transform=\"translate(1740 1950)\" inkscape:groupmode=\"layer\" inkscape:label=\"toast\">\n\u003crect x=\"0\" y=\"0\" width=\"530\" height=\"68\" rx=\"20\" fill=\"var(--navy)\" stroke=\"none\"/>\n\u003ctext x=\"265\" y=\"42\" text-anchor=\"middle\" font-size=\"20\" class=\"copy\" font-weight=\"600\" fill=\"var(--paper)\" data-slot=\"status\"/>\n\u003c/g>\n\u003cg id=\"totals\" data-size=\"556 624\" transform=\"translate(35 2554)\" inkscape:groupmode=\"layer\" inkscape:label=\"totals\">\n\u003crect x=\"0\" y=\"0\" width=\"556\" height=\"624\" rx=\"26\" fill=\"var(--paper)\" stroke=\"none\"/>\n\u003ctext x=\"32\" y=\"60\" text-anchor=\"start\" font-size=\"27\" class=\"heading\" font-weight=\"700\" fill=\"var(--navy)\">품목별 제조 집계\u003c/text>\n\u003cg transform=\"translate(476 26)\" data-do=\"back\" role=\"button\" tabindex=\"0\" aria-label=\"닫기\">\u003ccircle cx=\"24\" cy=\"24\" r=\"24\" fill=\"var(--bg)\"/>\u003cpath d=\"M5 5l14 14M5 19L19 5\" transform=\"translate(12.72 12.72) scale(0.94)\" stroke=\"var(--navy)\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/>\u003c/g>\n\u003ctext x=\"32\" y=\"106\" text-anchor=\"start\" font-size=\"17\" class=\"copy\" font-weight=\"400\" fill=\"var(--muted)\">현재 주문과 추가 주문을 모두 포함합니다.\u003c/text>\u003crect x=\"32\" y=\"133\" width=\"492\" height=\"48\" rx=\"12\" fill=\"var(--bg)\" stroke=\"none\"/>\n\u003ctext x=\"46\" y=\"164\" text-anchor=\"start\" font-size=\"17\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">음료 · 옵션\u003c/text>\n\u003ctext x=\"352\" y=\"164\" text-anchor=\"end\" font-size=\"17\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">전체\u003c/text>\n\u003ctext x=\"424\" y=\"164\" text-anchor=\"end\" font-size=\"17\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">완료\u003c/text>\n\u003ctext x=\"508\" y=\"164\" text-anchor=\"end\" font-size=\"17\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">남음\u003c/text>\n\u003cg transform=\"translate(0 0)\" data-slot=\"rows\"/>\u003crect x=\"32\" y=\"503\" width=\"492\" height=\"62\" rx=\"14\" fill=\"var(--bg)\" stroke=\"none\"/>\n\u003ctext x=\"46\" y=\"542\" text-anchor=\"start\" font-size=\"20\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">합계\u003c/text>\n\u003ctext x=\"352\" y=\"542\" text-anchor=\"end\" font-size=\"19\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"sum0\"/>\n\u003ctext x=\"424\" y=\"542\" text-anchor=\"end\" font-size=\"19\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"sum1\"/>\n\u003ctext x=\"508\" y=\"542\" text-anchor=\"end\" font-size=\"19\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"sum2\"/>\n\u003ctext x=\"32\" y=\"597\" text-anchor=\"start\" font-size=\"16\" class=\"copy\" font-weight=\"400\" fill=\"var(--muted)\">전달 완료와 취소 건은 제외합니다.\u003c/text>\n\u003c/g>\n\u003cg id=\"sumrow\" data-size=\"492 61\" transform=\"translate(628 2554)\" inkscape:groupmode=\"layer\" inkscape:label=\"sumrow\">\n\u003ctext x=\"14\" y=\"37\" text-anchor=\"start\" font-size=\"18\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"name\"/>\n\u003ctext x=\"320\" y=\"37\" text-anchor=\"end\" font-size=\"18\" class=\"copy\" font-weight=\"600\" fill=\"var(--muted)\" data-slot=\"sum0\"/>\n\u003ctext x=\"392\" y=\"37\" text-anchor=\"end\" font-size=\"18\" class=\"copy\" font-weight=\"600\" fill=\"var(--muted)\" data-slot=\"sum1\"/>\n\u003ctext x=\"476\" y=\"37\" text-anchor=\"end\" font-size=\"18\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"sum2\"/>\u003cpath d=\"M0 60h492\" stroke=\"var(--line)\" stroke-width=\"1.5\"/>\n\u003c/g>\n\u003cg id=\"queue\" data-size=\"556 548\" transform=\"translate(1157 2554)\" inkscape:groupmode=\"layer\" inkscape:label=\"queue\">\n\u003crect x=\"0\" y=\"0\" width=\"556\" height=\"548\" rx=\"26\" fill=\"var(--paper)\" stroke=\"none\"/>\n\u003ctext x=\"32\" y=\"60\" text-anchor=\"start\" font-size=\"26\" class=\"heading\" font-weight=\"700\" fill=\"var(--navy)\" data-slot=\"title\">대기 주문\u003c/text>\n\u003cg transform=\"translate(476 26)\" data-do=\"back\" role=\"button\" tabindex=\"0\" aria-label=\"닫기\">\u003ccircle cx=\"24\" cy=\"24\" r=\"24\" fill=\"var(--bg)\"/>\u003cpath d=\"M5 5l14 14M5 19L19 5\" transform=\"translate(12.72 12.72) scale(0.94)\" stroke=\"var(--navy)\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/>\u003c/g>\u003cpath d=\"M32 96h492\" stroke=\"var(--line)\" stroke-width=\"1.5\"/>\n\u003cg transform=\"translate(0 0)\" data-slot=\"rows\"/>\n\u003cg transform=\"translate(34 468)\" data-do=\"prev\" role=\"button\" tabindex=\"0\" aria-label=\"이전 페이지\">\u003ccircle cx=\"26\" cy=\"26\" r=\"26\" fill=\"var(--bg)\"/>\u003cpath d=\"M15 6l-6 6 6 6\" transform=\"translate(13.780000000000001 13.780000000000001) scale(1.0183333333333333)\" stroke=\"var(--navy)\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/>\u003c/g>\n\u003ctext x=\"278\" y=\"503\" text-anchor=\"middle\" font-size=\"21\" class=\"copy\" font-weight=\"600\" fill=\"var(--muted)\" data-slot=\"page\">1 / 1\u003c/text>\n\u003cg transform=\"translate(470 468)\" data-do=\"next\" role=\"button\" tabindex=\"0\" aria-label=\"다음 페이지\">\u003ccircle cx=\"26\" cy=\"26\" r=\"26\" fill=\"var(--bg)\"/>\u003cpath d=\"M9 6l6 6-6 6\" transform=\"translate(13.780000000000001 13.780000000000001) scale(1.0183333333333333)\" stroke=\"var(--navy)\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/>\u003c/g>\n\u003c/g>\n\u003cg id=\"queue-row\" data-size=\"492 112\" transform=\"translate(1750 2554)\" inkscape:groupmode=\"layer\" inkscape:label=\"queue-row\">\n\u003ctext x=\"0\" y=\"34\" text-anchor=\"start\" font-size=\"20\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"state\">현재 주문\u003c/text>\n\u003ctext x=\"492\" y=\"34\" text-anchor=\"end\" font-size=\"17\" class=\"copy\" font-weight=\"400\" fill=\"var(--muted)\" data-slot=\"time\">14:32\u003c/text>\n\u003ctext x=\"0\" y=\"66\" text-anchor=\"start\" font-size=\"16\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"top\"/>\n\u003ctext x=\"0\" y=\"91\" text-anchor=\"start\" font-size=\"16\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"bottom\"/>\u003cpath d=\"M0 111h492\" stroke=\"var(--line)\" stroke-width=\"1.5\"/>\n\u003c/g>\n\u003cg id=\"stock\" data-size=\"488 676\" transform=\"translate(35 3233)\" inkscape:groupmode=\"layer\" inkscape:label=\"stock\">\n\u003crect x=\"0\" y=\"0\" width=\"488\" height=\"676\" rx=\"26\" fill=\"var(--paper)\" stroke=\"none\"/>\n\u003ctext x=\"32\" y=\"60\" text-anchor=\"start\" font-size=\"28\" class=\"heading\" font-weight=\"700\" fill=\"var(--navy)\">재고 관리\u003c/text>\n\u003cg transform=\"translate(408 26)\" data-do=\"back\" role=\"button\" tabindex=\"0\" aria-label=\"닫기\">\u003ccircle cx=\"24\" cy=\"24\" r=\"24\" fill=\"var(--bg)\"/>\u003cpath d=\"M5 5l14 14M5 19L19 5\" transform=\"translate(12.72 12.72) scale(0.94)\" stroke=\"var(--navy)\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"/>\u003c/g>\n\u003ctext x=\"32\" y=\"107\" text-anchor=\"start\" font-size=\"16\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"sync\"/>\n\u003ctext x=\"32\" y=\"139\" text-anchor=\"start\" font-size=\"16\" class=\"copy\" font-weight=\"400\" fill=\"var(--muted)\">품절은 직접 설정하며 제조 수량과 별도로 관리합니다.\u003c/text>\u003cpath d=\"M32 164h424\" stroke=\"var(--line)\" stroke-width=\"1.5\"/>\n\u003cg transform=\"translate(32 167)\">\n\u003ctext x=\"0\" y=\"48\" text-anchor=\"start\" font-size=\"21\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">바나나 우유\u003c/text>\n\u003cg transform=\"translate(256 9)\" data-do=\"toggle:banana\" role=\"button\" tabindex=\"0\" aria-label=\"바나나 우유 판매 전환\">\u003crect x=\"0\" y=\"0\" width=\"168\" height=\"61\" rx=\"16\" fill=\"var(--bg)\" stroke=\"none\" data-slot=\"face\"/>\n\u003ctext x=\"62\" y=\"38\" text-anchor=\"middle\" font-size=\"18\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"mode\">판매 중\u003c/text>\u003crect x=\"111\" y=\"16\" width=\"46\" height=\"29\" rx=\"15\" fill=\"var(--navy)\" stroke=\"none\" data-slot=\"track\"/>\u003ccircle cx=\"142\" cy=\"30.5\" r=\"11\" fill=\"var(--paper)\" data-slot=\"knob\"/>\u003c/g>\u003cpath d=\"M0 79h424\" stroke=\"var(--line)\" stroke-width=\"1.5\"/>\u003c/g>\n\u003cg transform=\"translate(32 247)\">\n\u003ctext x=\"0\" y=\"48\" text-anchor=\"start\" font-size=\"21\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">초코 우유\u003c/text>\n\u003cg transform=\"translate(256 9)\" data-do=\"toggle:choco\" role=\"button\" tabindex=\"0\" aria-label=\"초코 우유 판매 전환\">\u003crect x=\"0\" y=\"0\" width=\"168\" height=\"61\" rx=\"16\" fill=\"var(--bg)\" stroke=\"none\" data-slot=\"face\"/>\n\u003ctext x=\"62\" y=\"38\" text-anchor=\"middle\" font-size=\"18\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"mode\">판매 중\u003c/text>\u003crect x=\"111\" y=\"16\" width=\"46\" height=\"29\" rx=\"15\" fill=\"var(--navy)\" stroke=\"none\" data-slot=\"track\"/>\u003ccircle cx=\"142\" cy=\"30.5\" r=\"11\" fill=\"var(--paper)\" data-slot=\"knob\"/>\u003c/g>\u003cpath d=\"M0 79h424\" stroke=\"var(--line)\" stroke-width=\"1.5\"/>\u003c/g>\n\u003cg transform=\"translate(32 327)\">\n\u003ctext x=\"0\" y=\"48\" text-anchor=\"start\" font-size=\"21\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">핫초코 전체\u003c/text>\n\u003cg transform=\"translate(256 9)\" data-do=\"toggle:cocoa\" role=\"button\" tabindex=\"0\" aria-label=\"핫초코 전체 판매 전환\">\u003crect x=\"0\" y=\"0\" width=\"168\" height=\"61\" rx=\"16\" fill=\"var(--bg)\" stroke=\"none\" data-slot=\"face\"/>\n\u003ctext x=\"62\" y=\"38\" text-anchor=\"middle\" font-size=\"18\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"mode\">판매 중\u003c/text>\u003crect x=\"111\" y=\"16\" width=\"46\" height=\"29\" rx=\"15\" fill=\"var(--navy)\" stroke=\"none\" data-slot=\"track\"/>\u003ccircle cx=\"142\" cy=\"30.5\" r=\"11\" fill=\"var(--paper)\" data-slot=\"knob\"/>\u003c/g>\u003cpath d=\"M0 79h424\" stroke=\"var(--line)\" stroke-width=\"1.5\"/>\u003c/g>\n\u003cg transform=\"translate(32 407)\">\n\u003ctext x=\"0\" y=\"48\" text-anchor=\"start\" font-size=\"21\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">마시멜로\u003c/text>\n\u003cg transform=\"translate(256 9)\" data-do=\"toggle:mallow\" role=\"button\" tabindex=\"0\" aria-label=\"마시멜로 판매 전환\">\u003crect x=\"0\" y=\"0\" width=\"168\" height=\"61\" rx=\"16\" fill=\"var(--bg)\" stroke=\"none\" data-slot=\"face\"/>\n\u003ctext x=\"62\" y=\"38\" text-anchor=\"middle\" font-size=\"18\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"mode\">판매 중\u003c/text>\u003crect x=\"111\" y=\"16\" width=\"46\" height=\"29\" rx=\"15\" fill=\"var(--navy)\" stroke=\"none\" data-slot=\"track\"/>\u003ccircle cx=\"142\" cy=\"30.5\" r=\"11\" fill=\"var(--paper)\" data-slot=\"knob\"/>\u003c/g>\u003cpath d=\"M0 79h424\" stroke=\"var(--line)\" stroke-width=\"1.5\"/>\u003c/g>\n\u003cg transform=\"translate(32 487)\">\n\u003ctext x=\"0\" y=\"48\" text-anchor=\"start\" font-size=\"21\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\">아이스티\u003c/text>\n\u003cg transform=\"translate(256 9)\" data-do=\"toggle:tea\" role=\"button\" tabindex=\"0\" aria-label=\"아이스티 판매 전환\">\u003crect x=\"0\" y=\"0\" width=\"168\" height=\"61\" rx=\"16\" fill=\"var(--bg)\" stroke=\"none\" data-slot=\"face\"/>\n\u003ctext x=\"62\" y=\"38\" text-anchor=\"middle\" font-size=\"18\" class=\"copy\" font-weight=\"600\" fill=\"var(--navy)\" data-slot=\"mode\">판매 중\u003c/text>\u003crect x=\"111\" y=\"16\" width=\"46\" height=\"29\" rx=\"15\" fill=\"var(--navy)\" stroke=\"none\" data-slot=\"track\"/>\u003ccircle cx=\"142\" cy=\"30.5\" r=\"11\" fill=\"var(--paper)\" data-slot=\"knob\"/>\u003c/g>\u003cpath d=\"M0 79h424\" stroke=\"var(--line)\" stroke-width=\"1.5\"/>\u003c/g>\n\u003cg transform=\"translate(32 585)\" data-do=\"back\" role=\"button\" tabindex=\"0\" aria-label=\"닫기\">\u003crect x=\"0\" y=\"0\" width=\"424\" height=\"59\" rx=\"15\" fill=\"var(--navy)\" stroke=\"none\" data-slot=\"face\"/>\n\u003ctext x=\"212\" y=\"36.85\" text-anchor=\"middle\" font-size=\"21\" class=\"copy\" font-weight=\"600\" fill=\"var(--paper)\">닫기\u003c/text>\u003c/g>\n\u003c/g>\n\u003c/svg>";
const scene=document.getElementById('scene'), live=document.getElementById('live');
const TEST=false,cfg=window.CAFE_CONFIG,NS='http://www.w3.org/2000/svg';
const names={banana:'바나나 우유',choco:'초코 우유',cocoa:'핫초코',mallow:'핫초코',tea:'아이스티'};
const MAX=12, green='var(--navy)', brown='var(--navy)', soft='var(--bg)', mint='var(--bg)',white='var(--paper)',rust='var(--danger)';
const tableName=s=>Number(s)+'번 테이블',valid=s=>/^0[1-7]$/.test(s);
const hot=k=>k==='cocoa'||k==='mallow';
const label=k=>!hot(k)?'':'마시멜로 '+(k==='mallow'?'있음':'없음');
const meta=k=>label(k);
const title=k=>names[k]+(hot(k)?' · '+label(k):'');
const clock=v=>new Date(v).toLocaleTimeString('ko-KR',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Seoul'});
let cache={},localOK=true;
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{localOK=false}cache[k]=v}
function read(k,fallback){try{let r=localStorage.getItem(k);if(r!==null)return JSON.parse(r)}catch{localOK=false}return cache[k]??fallback}
function key(s){return TEST?`restplay-v4-demo-${s}`:`restplay-v2-${cfg?.projectId}-${s}`}
let orders={},catalog={},cart=[],pending=null,uid='',station='',panel='',tab='open',target='',choice='',pin='',error='',banner='',fatal='';
let ready=false,busy=false,online=TEST,screen='gate',page=0,allowed=false,api,db,staffDB,staffAuth,authLib,adminOK=false,templates,autoTimer,bannerTimer,lastPanel='',assignment='',unwatchStaff=[],offStock,forceLock=!!document.body.dataset.locked || (TEST && location.hash==='#admin');
// PIN protects only the local settings UI. Firebase rules authorize every privileged write.
const LOCAL_PIN=String(window.CAFE_ADMIN_PIN??'1234');
let kitchenOnly=forceLock||read(key('kitchen-role'),false)===true;
if(kitchenOnly)forceLock=true;
let accountNext=null,staffVerified=false,revoking=false,staffConnection=false;
const staff=()=>screen==='kitchen'&&adminOK;
const sold=k=>!!(catalog[k]||k==='mallow'&&catalog.cocoa);
const sorted=()=>Object.values(orders).sort((a,b)=>a.created-b.created||a.seq-b.seq);
let confirmRev=-1,staffOnline=TEST,stockReady=TEST,ordersReady=TEST;
const revision=o=>o?.rev||0;
const closed=o=>['done','cancelled'].includes(o.stage);
const connected=()=>online&&(!staff()||(staffOnline&&staffVerified&&staffConnection&&stockReady&&ordersReady));
const active=()=>sorted().filter(o=>!closed(o));
const lane=s=>active().filter(o=>o.station===s);
const doneCount=o=>o.items.filter(i=>i.done).length;
const grouped=a=>[...new Set(a)].map(k=>({id:k,n:a.filter(v=>v===k).length}));
const W=()=>document.documentElement.clientWidth,H=()=>window.innerHeight;

const $=(n,s)=>n.querySelector(s);
const slot=(n,s)=>$(n,`[data-slot="${s}"]`);
const btn=(n,s)=>$(n,`[data-do="${s}"]`);
const fill=(el,color)=>el.setAttribute('fill',color);
function txt(n,k,v){let t=slot(n,k);if(t)t.textContent=v}
function show(n,on){if(n)n.setAttribute('display',on?'inline':'none')}
function enable(n,on,dim=true){
 if(!n)return;
 n.setAttribute('aria-disabled',String(!on));n.setAttribute('tabindex',on?'0':'-1');
 n.setAttribute('opacity',dim&&!on?'.42':'1')
}
function relabel(n,op,aria){n.dataset.do=op;if(aria)n.setAttribute('aria-label',aria)}
function move(n,x,y,k=1){n.setAttribute('transform',`translate(${x} ${y}) scale(${k})`);return n}
function layer(id,x=0,y=0,k=1){
 let n=document.importNode(templates.getElementById(id),true);n.removeAttribute('id');n.dataset.layer=id;return move(n,x,y,k)
}
function group(parent,...els){const n=document.createElementNS(NS,'g');n.append(...els);parent.append(n);return n}
function modalLayer(id){
 const n=layer(id),[w,h]=n.dataset.size.split(' ').map(Number);
 let s=Math.min((W()-24)/w,(H()-24)/h,Math.max(1,Math.min(W(),H())/790));
 move(n,(W()-w*s)/2,(H()-h*s)/2,s);return n
}
function animate(n){if(lastPanel!==panel)n.classList.add('popup');return n}
function setHeight(h){scene.setAttribute('height',String(Math.ceil(h)));scene.setAttribute('viewBox',`0 0 ${W()} ${Math.ceil(h)}`)}
function gate(base){
 const g=modalLayer('gate');
 if(fatal){txt(g,'title','연결 확인');txt(g,'info',fatal);txt(g,'submit','다시 시도');relabel(btn(g,'settings'),'reload','다시 시도')}
 else if(!TEST&&!cfg){txt(g,'title','카페 연결 준비');txt(g,'info','압축을 풀고 setup.html을 먼저 열어 주세요.');txt(g,'submit','설정 안내');relabel(btn(g,'settings'),'setup','설정 안내')}
 else if(!ready){txt(g,'title','연결 중');txt(g,'submit','잠시만 기다려 주세요');enable(btn(g,'settings'),false)}
 else{txt(g,'title',kitchenOnly?'제조용 기기 인증':forceLock?'관리자 인증':'주문 기기 설정');txt(g,'info','쉬어가; 놀다가');enable(btn(g,'settings'),ready)}
 base.append(g)
}

function drawTotals(){
 const n=modalLayer('totals'),cups=active().flatMap(o=>o.items);
 function amounts(g,items){
  const done=items.filter(x=>x.done).length;
  [items.length,done,items.length-done].forEach((v,i)=>txt(g,'sum'+i,v+'잔'))
 }
 Object.keys(names).forEach((k,i)=>{
  const g=layer('sumrow',32,187+i*61);
  txt(g,'name',title(k));amounts(g,cups.filter(x=>x.drink===k));slot(n,'rows').append(g)
 });
 amounts(n,cups);return n
}

function toggleState(n){
 txt(n,'sync',TEST?'연습 모드 · 이 브라우저에만 저장됩니다.':connected()?'실시간 연결 · 모든 테이블에 바로 반영됩니다.':'연결 대기 중 · 재고 변경이 잠겼습니다.');
 for(const k of Object.keys(names)){
  const row=btn(n,'toggle:'+k),out=!!catalog[k];
  const limited=k==='mallow'&&!!catalog.cocoa;
  row.setAttribute('aria-pressed',String(!out&&!limited));relabel(row,'toggle:'+k+':'+Number(out));enable(row,connected()&&!busy&&!limited);
  if(out||limited){fill(slot(row,'face'),'var(--rose)');fill(slot(row,'track'),rust);fill(slot(row,'mode'),rust);txt(row,'mode',limited?'판매 중지':'품절');slot(row,'knob').setAttribute('cx',126)}
 }
}

function drawPopup(box){
 let n,disable=false;

 if(panel==='totals'){
  n=drawTotals()
 }else if(panel==='pin'){
  n=modalLayer('pin');txt(n,'dots','● '.repeat(pin.length).trim());enable(btn(n,'login'),pin.length>0&&!busy);
  if(busy)txt(n,'submit','확인 중…')
 }else if(panel==='settings'){
  n=modalLayer('settings');txt(n,'fullText',fullNow()?'화면 축소':'전체화면');btn(n,'full').setAttribute('aria-label',fullLabel());
  for(let i=1;i<=7;i++){
   const a=btn(n,'assign:0'+i);
   if(station==='0'+i){fill(slot(a,'face'),mint);slot(a,'face').setAttribute('stroke',green)}
  }
  txt(n,'error',!connected()?'연결 대기 중':kitchenOnly?'제조용 기기입니다.':TEST?'연습 모드 · 변경 사항은 이 브라우저에만 저장됩니다.':'같은 테이블에 여러 기기를 연결할 수 있어요.');
  for(const b of n.querySelectorAll('[data-do^="assign:"]'))enable(b,connected()&&!kitchenOnly);
  for(const b of n.querySelectorAll('[data-do=kitchen],[data-do=lock]'))enable(b,connected());
 }else if(panel==='stock'){
  n=modalLayer('stock');toggleState(n)
 }else if(panel==='queue'){
  n=modalLayer('queue');const list=lane(target);const pages=Math.max(1,Math.ceil(list.length/3));page=Math.min(page,pages-1);
  txt(n,'title',tableName(target)+' 주문 순서');txt(n,'page',`${page+1} / ${pages}`);enable(btn(n,'prev'),page>0);enable(btn(n,'next'),page+1<pages);
  list.slice(page*3,page*3+3).forEach((o,i)=>{
   const num=page*3+i,r=layer('queue-row',32,99+i*112);txt(r,'state',num?'대기 '+num:'현재 주문');txt(r,'time',o.items.length+'잔  ·  '+clock(o.created));listText(r,o,true);slot(n,'rows').append(r)
  });
 }else{
  n=modalLayer('dialog');
  const messages={
   discard:[choice==='kitchen'?'제조 화면으로 변경':tableName(choice)+'로 변경',tableName(station)+'의 음료 '+cart.length+'잔이 삭제됩니다.','비우고 변경'],

  };
  const [title,info,cap]=messages[panel];txt(n,'title',title);txt(n,'info',info);txt(n,'submit',busy?'확인 중…':cap);
  enable(btn(n,'ok'),!busy&&online)
 }
 box.append(animate(n));return n
}
function listText(row,o,small=false){
 const parts=grouped(o.items.map(i=>i.drink)).map(({id,n})=>`${title(id)} × ${n}`);
 let a='',b='';for(const part of parts){if(!b&&a.length+part.length<=(small?29:36))a+=(a?'   ':'')+part;else b+=(b?'   ':'')+part}
 txt(row,'top',a);txt(row,'bottom',b);
 for(const k of ['top','bottom']){const t=slot(row,k);if(t.textContent.length>(small?30:39)){t.setAttribute('textLength',small?'459':'692');t.setAttribute('lengthAdjust','spacingAndGlyphs')}}
}
// The two scrolling surfaces are native so touch, keyboard and inertia work without scaling text.
const surface=document.createElement('section'),overlay=document.createElement('section');
surface.id='board';overlay.id='paper';surface.hidden=overlay.hidden=true;
scene.before(surface);scene.after(overlay);
for(const root of [overlay,surface])root.addEventListener('click',e=>trigger(e.target.closest('[data-do]')));
let boardPage=0;
const fullNow=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
const fullLabel=()=>fullNow()?'전체화면 해제':'전체화면';
async function toggleFull(){
 const el=document.documentElement;
 try{
  if(fullNow())await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
  else await (el.requestFullscreen||el.webkitRequestFullscreen).call(el);
  render()
 }catch{flash('브라우저의 전체화면 메뉴를 이용해 주세요.')}
}
for(const ev of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(ev,()=>requestAnimationFrame(render));
function ui(parent,tag,cls,caption){
 const n=document.createElement(tag);n.className=cls;
 if(caption!==undefined)n.textContent=caption;
 parent.append(n);return n
}
function action(parent,op,caption,cls='',on=true,labelText=''){
 const n=ui(parent,'button',cls,caption);
 n.type='button';n.dataset.do=op;n.disabled=!on;n.setAttribute('aria-disabled',String(!on));
 if(labelText)n.setAttribute('aria-label',labelText);
 return n
}
function symbol(parent,type){
 const n=document.createElementNS(NS,'svg'),use=document.createElementNS(NS,'use');
 n.setAttribute('aria-hidden','true');n.setAttribute('viewBox',type==='brand'?'0 0 399 65':'0 0 24 24');n.setAttribute('class','glyph '+type);
 use.setAttribute('href','#'+type);n.append(use);parent.prepend(n);return n
}
function quantity(n,k,v){
 const q=ui(n,'span','measure');ui(q,'span','',k);ui(q,'strong','',v);return q
}
function ticket(parent,o,arr,positions){
 const n=doneCount(o),ct=o.items.length,all=n===ct,ok=connected()&&!busy;
 const card=ui(parent,'article','ticket '+(all?'ready':'doing'));
 card.dataset.layer='ticket';card.dataset.ticket=o.id;
 const header=ui(card,'header','cardTop'),line=ui(header,'div','spread');
 ui(line,'h2','',tableName(o.station));
 if(arr.length>1)action(line,'queue:'+o.station,'추가 주문 '+(arr.length-1)+'건  ›','queued');
 const info=ui(header,'div','spread subline');
 ui(info,'span','',clock(o.created)+'  ·  '+(all?'전달 대기':'미완'));
 ui(info,'strong','',n+' / '+ct+'잔 완료');
 const progress=ui(header,'div','progress');ui(progress,'div','').style.width=100*n/ct+'%';
 const list=ui(card,'div','items');list.tabIndex=0;list.setAttribute('aria-label',tableName(o.station)+' 주문 내용');

 for(const {id,n:count} of grouped(o.items.map(i=>i.drink))){
  const matches=o.items.map((v,i)=>({...v,i})).filter(v=>v.drink===id);
  const done=matches.filter(v=>v.done),next=matches.find(v=>!v.done),undo=done[done.length-1];
  const row=ui(list,'div','item'+(!next?' struck':'')+(done.length&&next?' partial':''));
  row.dataset.layer='kitem';
  const op=item=>'tick:'+o.id+':'+item.i+':'+Number(item.done)+':'+revision(o);
  const press=next||undo;
  const main=action(row,op(press),'','dish',ok,title(id)+(next?' 한 잔 완료':' 한 잔 되돌리기'));
  main.setAttribute('aria-pressed',next?(done.length?'mixed':'false'):'true');
  main.dataset.drink=id;main.dataset.action=next?'tick':'undoCup';
  ui(main,'span','indicator',!next?'✓':done.length?'−':'');
  const name=ui(main,'span','drink');ui(name,'strong','',names[id]);ui(name,'small','',meta(id));
  const marks=ui(main,'span','marks');
  ui(marks,'b','',count===1?count+'잔':done.length+' / '+count+'잔');
  if(count>1){
   const units=ui(marks,'span','cupUnits');
   units.setAttribute('aria-hidden','true');
   units.style.setProperty('--cups',Math.min(6,count));
   for(let j=0;j<count;j++)ui(units,'i',j<done.length?'made':'');
   main.setAttribute('aria-label',title(id)+' '+count+'잔 중 '+done.length+'잔 완료, '+(next?'한 잔 완료':'한 잔 되돌리기'));
  }
  if(undo&&next){
   const back=action(row,op(undo),'↶','revert',ok,title(id)+' 한 잔 되돌리기');
   back.dataset.action='undoCup';back.dataset.drink=id
  }
 }
 const foot=ui(card,'footer','actions');
 action(foot,'cancel:'+o.id+':0:0:'+revision(o),'주문 취소','cancel',ok);
 if(all)action(foot,'final:'+o.id+':0:0:'+revision(o),'전달 완료','primary',ok);
 else ui(foot,'span','remaining','미완 · '+(ct-n)+'잔 남음');
 list.scrollTop=positions.get(o.id)||0;
}
function drawKitchen(){
 const list=active(),done=sorted().filter(closed).sort((a,b)=>b.finished-a.finished),stations=[...new Set(list.map(o=>o.station))].sort();
 const cups=list.reduce((s,o)=>s+o.items.length,0),made=list.reduce((s,o)=>s+doneCount(o),0);
 const positions=new Map([...surface.querySelectorAll('.ticket')].map(t=>[t.dataset.ticket,t.querySelector('.items').scrollTop]));
 const past=surface.querySelector('.past')?.scrollTop||0;
 surface.replaceChildren();surface.hidden=false;surface.classList.toggle('expanded',fullNow());
 surface.dataset.layer=W()<980?'bar800':'bar1200';
 const bar=ui(surface,'header','toolbar');
 const titleBox=ui(bar,'div','identity');symbol(titleBox,'brand');titleBox.setAttribute('aria-label','쉬어가; 놀다가');
 const sync=ui(bar,'span','sync'+(connected()?'':' lost'),TEST?'연습 모드':connected()?'실시간 연결':'연결 대기');
 action(bar,'totals','품목별 집계','quiet');
 action(bar,'stock','재고 관리','quiet');
 action(bar,'settings','기기 변경','quiet');
 const full=action(bar,'full','','expand',true,fullLabel());symbol(full,fullNow()?'shrink':'expand');full.title=fullLabel();ui(full,'span','',fullNow()?'화면 축소':'전체화면');
 const nav=ui(surface,'div','subnav');
 const tabs=ui(nav,'div','tabs');
 action(tabs,'open','주문 현황',tab==='open'?'selected':'');
 action(tabs,'history','처리 내역 '+done.length,tab==='history'?'selected':'');
 const stats=ui(nav,'div','stats');stats.dataset.slot='stats';
 if(tab==='open'){
  quantity(stats,'테이블 ',stations.length);quantity(stats,'주문 ',list.length+'건');
  quantity(stats,'총 ',cups+'잔');quantity(stats,'완료 ',made+'잔');quantity(stats,'남음 ',(cups-made)+'잔');
 }else{
  quantity(stats,'전달 ',done.filter(o=>o.stage==='done').length+'건');quantity(stats,'취소 ',done.filter(o=>o.stage==='cancelled').length+'건')
 }
 const columns=W()<650?1:W()<1030?2:W()<1500?3:4;
 const pages=Math.max(1,Math.ceil(stations.length/columns));boardPage=Math.min(boardPage,pages-1);
 if(tab==='open'&&pages>1){
  const pager=ui(nav,'div','pager');
  action(pager,'pageBack','‹','',boardPage>0,'이전 테이블');ui(pager,'b','',(boardPage+1)+' / '+pages);
  action(pager,'pageNext','›','',boardPage+1<pages,'다음 테이블')
 }
 if(!(tab==='open'?list:done).length){
  const e=ui(surface,'section','vacant');
  ui(e,'h2','',tab==='open'?'대기 중인 주문이 없습니다.':'처리한 주문이 없습니다.');
  if(TEST&&tab==='open')action(e,'sample','예시 주문 불러오기','quiet');return
 }
 if(tab==='history'){
  const wrap=ui(surface,'section','past');
  for(const o of done){
   const card=ui(wrap,'article','record');card.dataset.layer='history-row';
   const head=ui(card,'div','spread');
   ui(head,'h2','',tableName(o.station)+' · '+o.items.length+'잔');
   ui(head,'b',o.stage==='done'?'':'voided',clock(o.created)+' → '+clock(o.finished)+' · '+(o.stage==='done'?'전달 완료':'주문 취소'));
   ui(card,'p','',grouped(o.items.map(v=>v.drink)).map(g=>title(g.id)+' × '+g.n).join('   /   '));

  }
  wrap.scrollTop=past;return
 }
 const grid=ui(surface,'section','deck');grid.style.setProperty('--cols',columns);
 for(const s of stations.slice(boardPage*columns,(boardPage+1)*columns)){const arr=lane(s);ticket(grid,arr[0],arr,positions)}
}
function drawReview(){
 const old=lastPanel===panel?overlay.querySelector('.scroll')?.scrollTop:0;
 overlay.replaceChildren();overlay.hidden=false;
 const final=panel!=='review',cancel=panel==='cancel',o=orders[target];
 const list=final?(o?.items||[]).map(i=>i.drink):cart;
 const modal=ui(overlay,'section','check');modal.dataset.layer='review';
 modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-labelledby','verifyTitle');
 const h=ui(modal,'header','spread');
 ui(h,'h2','',cancel?'주문 취소':'주문 확인').id='verifyTitle';
 ui(h,'b','tableId',final?(o?tableName(o.station):''):tableName(station));
 action(h,'back','×','close',!busy,'닫기');
 const sc=ui(modal,'div','scroll');sc.tabIndex=0;
 for(const g of grouped(list)){
  const line=ui(sc,'div','spread reviewLine');line.dataset.layer='review-row';
  ui(line,'b','',title(g.id));ui(line,'strong','',g.n+'잔')
 }

 const footer=ui(modal,'footer','confirm');
 const total=ui(footer,'div','spread');ui(total,'b','','총 수량');ui(total,'strong','',list.length+'잔');
 let disabled=false,warning='';
 if(final){
  disabled=!o||closed(o)||revision(o)!==confirmRev||lane(o.station)[0]?.id!==target;
  if(disabled)warning='주문이 변경되었습니다. 다시 확인해 주세요.';
  else if(cancel)warning='취소한 주문은 되돌릴 수 없습니다.'
 }else{
  disabled=!cart.length||cart.some(sold);
  if(cart.some(sold))warning='품절된 음료를 주문표에서 삭제해 주세요.'
 }
 if(!connected())warning='연결을 기다리는 중입니다.';
 if(warning)ui(footer,'div','warning',warning);
 const actions=ui(footer,'div','actions');
 action(actions,'back','돌아가기','quiet',!busy);
 action(actions,final?'void:'+target+':0:0:'+confirmRev:'send',busy?'확인 중…':cancel?'주문 취소 확정':'주문하기',cancel?'primary danger':'primary',!disabled&&!busy&&connected());
 sc.scrollTop=old||0;
 return modal
}
overlay.addEventListener('click',e=>{if(e.target===overlay&&!busy)back()});

// Host owns the overlay, not the game's progress, timers or scores.
const byId=id=>document.getElementById(id);
const dock=byId('booth'), rail=byId('orderRail'), handle=byId('orderHandle'), pane=byId('orderPane');
const listBox=byId('orderList'), dim=byId('orderDim'), checkout=byId('orderReview'), gear=byId('stationButton');
const guest=()=>screen==='menu'&&valid(station)&&!forceLock&&!kitchenOnly;
let frame=null, drawerOpen=false,canOrder=false,drag=null,closeTimer=0,successTimer=0,success=false;
let lastFocus=null;
const counters=new Map();
const mounted=()=>guest()&&canOrder;
const plusMinus=plus=>'<svg class="lineIcon" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h16'+(plus?'M12 4v16':'')+'"/></svg>';
function buildMenu(){
  let card;
  for(const id of ['banana','choco','cocoa','mallow','tea']){
    if(id!=='mallow')card=ui(listBox,'section','drinkCard');
    const row=ui(card,'div','drinkLine'),desc=ui(row,'div','drinkLabel');
    row.dataset.id=id;
    ui(desc,'strong','',names[id]);
    if(hot(id))ui(desc,'small','',label(id));
    const unavailable=ui(desc,'em','','품절');
    const c=ui(row,'div','counter');
    const less=ui(c,'button','minus'), qty=ui(c,'output','',0),more=ui(c,'button','plus');
    less.innerHTML=plusMinus(false);more.innerHTML=plusMinus(true);
    less.setAttribute('aria-label',title(id)+' 한 잔 빼기'); more.setAttribute('aria-label',title(id)+' 한 잔 추가');
    qty.setAttribute('aria-label',title(id)+' 수량');
    less.onclick=()=>changeCup(id,-1);more.onclick=()=>changeCup(id,1);
    counters.set(id,{row,less,qty,more,unavailable})
  }
  gear.querySelector('.practice').hidden=!TEST;
}
function changeCup(k,step){
  if(!mounted()||!drawerOpen||panel||busy||holdsCart())return;
  if(step>0&&!sold(k)&&cart.length<MAX)cart.push(k);
  else if(step<0&&cart.includes(k))cart.splice(cart.lastIndexOf(k),1);
  else return;
  success=false;refreshDrawer();
}
function refreshDrawer(){
  if(!guest())return;
  const n=cart.length,hold=holdsCart();
  for(const [id,c] of counters){
    const count=cart.filter(v=>v===id).length, unavailable=sold(id);
    c.row.classList.toggle('picked',count>0);
    c.row.classList.toggle('sold',unavailable);
    c.unavailable.hidden=!unavailable;
    if(c.qty.value!==String(count))c.qty.value=String(count);
    c.less.disabled=busy||hold||!count;
    c.more.disabled=busy||hold||unavailable||n>=MAX;
  }
  byId('orderAmount').querySelector('b').textContent=n;
  byId('orderBadge').hidden=!n;byId('orderBadge').textContent=n;
  byId('stationName').textContent=tableName(station);
  gear.setAttribute('aria-label',tableName(station)+' · 관리자 설정');
  gear.disabled=!!pending||busy;
  const unavailable=cart.some(sold);
  const note=byId('boothNote');
  note.textContent=unavailable?'품절된 음료의 수량을 0으로 줄여 주세요.':
    !online||!ready?'연결을 기다리고 있어요.':
    pending&&detached?'이전 주문의 접수를 확인하고 있어요.':
    pending&&retryCount>=3?'접수 확인 중이에요. 오래 걸리면 직원에게 알려 주세요.':
    !localOK?'브라우저 저장 공간을 확인해 주세요.':'';
  note.hidden=!note.textContent;
  checkout.disabled=!n||busy||unavailable||!online||!ready||!!pending||!localOK;
  checkout.classList.toggle('success',success);
  checkout.textContent=pending?'접수 확인 중…':success?'✓   주문이 접수됐어요':!online||!ready?'연결 대기 중':'주문하기';
}
function resetDraft(){
  cart=[];success=false;clearTimeout(successTimer);listBox.scrollTop=0;
  if(pending){detached=true;save(key('detached-'+uid),true)}
  refreshDrawer()
}
function attachGame(){
  if(frame)return;
  frame=document.createElement('iframe');frame.id='gameCanvas';frame.title='세미콜론(;)을 찾아라!';
  frame.allow='fullscreen';canOrder=false;
  frame.addEventListener('booth:state',e=>{
    canOrder=e.detail===true;
    if(!canOrder)closeDrawer(false);
    syncGuest();
  });
  frame.addEventListener('booth:handoff',()=>{resetDraft();closeDrawer(false)});
  // Only load game code after a customer station has been chosen.
  frame.src='./game.html?v=9';
  dock.before(frame);
}
function detachGame(){
  closeDrawer(false);frame?.remove();frame=null;canOrder=false;dock.hidden=true;lastFocus=null;
}
function syncGuest(){
  if(!guest()){if(frame)detachGame();return}
  attachGame();
  dock.hidden=!canOrder;
  dock.inert=!!panel||busy;
  frame.inert=drawerOpen||!!panel||!!drag||!!closeTimer;
  frame.tabIndex=frame.inert?-1:0;
  frame.setAttribute('aria-hidden',String(frame.inert));
  if(frame.inert && document.activeElement===frame)frame.blur();
  pane.inert=!drawerOpen;
  pane.setAttribute('aria-hidden',String(!drawerOpen));
  handle.setAttribute('aria-expanded',String(drawerOpen));
  handle.title=drawerOpen?'음료 주문 닫기':'음료 주문 열기';
  handle.setAttribute('aria-label',handle.title);
  dock.classList.toggle('reveal',drawerOpen);
  refreshDrawer();
}
function openDrawer(){
  if(!mounted()||panel||busy)return;
  clearTimeout(closeTimer);closeTimer=0;
  if(!drawerOpen){
    try{lastFocus=frame.contentDocument?.activeElement}catch{}
    drawerOpen=true;syncGuest();
    byId('orderClose').focus({preventScroll:true})
  }
}
function closeDrawer(restore=true){
  clearDrag();
  clearTimeout(closeTimer);closeTimer=0;
  const wasOpen=drawerOpen;drawerOpen=false;
  if(wasOpen&&restore&&mounted()){
    closeTimer=setTimeout(()=>{closeTimer=0;if(!mounted()||drawerOpen||panel)return;
      syncGuest();
      if(lastFocus?.isConnected&&lastFocus.tagName!=='BODY')lastFocus.focus({preventScroll:true});
      else handle.focus({preventScroll:true});
      lastFocus=null;
    },matchMedia('(prefers-reduced-motion: reduce)').matches?0:245)
  }
  if(guest()&&frame)syncGuest();
}
function clearDrag(){
  drag=null;dock.classList.remove('dragging');rail.style.transform='';dim.style.opacity='';
}
function bindSwipe(el,onHandle=false){
  el.addEventListener('pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||panel||!mounted()||busy||drag||(!onHandle&&e.target.closest('button')))return;
    drag={x:e.clientX,y:e.clientY,id:e.pointerId,w:rail.offsetWidth,opened:drawerOpen,started:false};
    el.setPointerCapture(e.pointerId)
  });
  el.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.started){
      if(Math.abs(dx)<6||Math.abs(dy)>Math.abs(dx))return;
      drag.started=true;dock.classList.add('dragging');syncGuest()
    }
    const shift=Math.max(0,Math.min(drag.w,(drag.opened?0:drag.w)+dx));
    rail.style.transform='translateX('+shift+'px)';
    dim.style.opacity=String(1-shift/drag.w);
  });
  el.addEventListener('pointerup',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x;
    const reveal=drag.started?(drag.opened?dx<38:dx< -38):(onHandle?!drag.opened:drag.opened);
    clearDrag();
    if(reveal)openDrawer();else closeDrawer();
    syncGuest()
  });
  for(const kind of ['pointercancel','lostpointercapture'])el.addEventListener(kind,e=>{
    if(drag?.id===e.pointerId){clearDrag();syncGuest()}
  });
}
bindSwipe(handle,true);bindSwipe(byId('orderHeading'));bindSwipe(listBox);
handle.onclick=e=>{if(e.detail===0)(drawerOpen?closeDrawer():openDrawer())};
byId('orderClose').onclick=()=>closeDrawer();
dim.onclick=()=>{if(!panel)closeDrawer()};
gear.onclick=()=>{if(drawerOpen&&mounted()&&!panel&&!gear.disabled)triggerSettings()};
checkout.onclick=()=>{if(drawerOpen&&mounted()&&!panel&&!checkout.disabled)openPanel('review')};
function triggerSettings(){allowed=false;openPanel('pin')}
window.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!panel&&drawerOpen){e.preventDefault();closeDrawer()}
  if(e.key!=='Tab'||(!panel&&!drawerOpen))return;
  const root=panel?(overlay.hidden?scene:overlay):dock;
  const choices=[...root.querySelectorAll('button:enabled,input:enabled,[tabindex="0"]')].filter(el=>!el.closest('[inert],[hidden],[display=none],.blocked')&&el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden');
  if(!choices.length)return;
  const index=choices.indexOf(document.activeElement);
  if(index<0||(!e.shiftKey&&index===choices.length-1)||(e.shiftKey&&index===0)){
    e.preventDefault();choices[e.shiftKey?choices.length-1:0].focus({preventScroll:true})
  }
});
buildMenu();

function render(){
 if(!templates||templates.querySelector('parsererror'))return;
 scene.setAttribute('aria-label',staff()?'제조 화면':screen==='gate'?'기기 설정':'주문 화면');
 const offset=window.scrollY;const prev=document.activeElement?.dataset?.do;
 for(const el of scene.querySelectorAll(':scope > g'))el.remove();
 setHeight(H());
 const base=group(scene);
 const paperOpen=['review','cancel','account'].includes(panel);
 scene.classList.toggle('guest',guest());
 syncGuest();
 surface.classList.remove('blocked');surface.hidden=!staff();surface.inert=!!panel||busy;
 overlay.hidden=!paperOpen;if(!paperOpen)overlay.replaceChildren();
 scene.classList.toggle('overBoard',staff());scene.classList.toggle('withModal',!!panel&&!paperOpen);
 if(staff())drawKitchen();else{surface.replaceChildren();delete surface.dataset.layer;boardPage=0}
 if(!staff()&&!guest())gate(base)
 const y=Math.min(offset,Math.max(0,Number(scene.getAttribute('height'))-H()));
 let activeArea=staff()?surface:base;
 if(panel){
  base.setAttribute('aria-hidden','true');base.classList.add('blocked');
  base.querySelectorAll('[data-do]').forEach(el=>el.setAttribute('tabindex','-1'));
  if(paperOpen)activeArea=panel==='account'?drawAccount():drawReview();else{
  const box=move(group(scene),0,y),veil=document.createElementNS(NS,'rect');
  veil.setAttribute('width',W());veil.setAttribute('height',H());veil.setAttribute('fill','var(--navy)');veil.setAttribute('opacity','.59');
  veil.dataset.do='back';
  box.append(veil);
  const n=drawPopup(box);if(error)txt(n,'error',error);
  activeArea=n;
  {n.setAttribute('role','dialog');n.setAttribute('aria-modal','true')}
 }
 }
 lastPanel=panel;
 activeArea.classList.toggle('blocked',busy);

 const notice=(panel? '':banner)||(!guest()&&!TEST&&ready&&(!online||(staff()&&!staffOnline))?'연결이 끊어졌습니다. 다시 연결하는 중입니다.':'');
 if(notice||banner){
  const k=Math.min(.95,(W()-24)/530);const n=layer('toast',(W()-530*k)/2,staff()&&!panel?y+6:y+H()-68*k-18,k);txt(n,'status',notice||banner);n.classList.add('no-events');scene.append(n)
 }
 document.documentElement.style.overflow=panel?'hidden':'';
 if(prev){const next=[...activeArea.querySelectorAll('[data-do]')].find(e=>e.dataset.do===prev&&!e.closest('[display=none]'));next?.focus({preventScroll:true})}
}
function flash(s){
 banner=s;live.textContent=s;clearTimeout(bannerTimer);
 bannerTimer=setTimeout(()=>{banner='';render()},2200);render()
}
function openPanel(k='',id=''){
 clearTimeout(autoTimer);clearTimeout(bannerTimer);banner='';error='';panel=k;target=id;page=0;
 if(k==='pin')pin='';
 if(k==='cancel')confirmRev=revision(orders[id]);
 render();

 if(['pin','settings','discard'].includes(k))autoTimer=setTimeout(()=>{if(!busy)leaveSettings()},60000);
 if(k==='account')overlay.querySelector('input')?.focus({preventScroll:true});
 if(!k&&guest()&&drawerOpen)byId('orderClose').focus({preventScroll:true});
}
const ref=p=>api.ref(db,p),sref=p=>api.ref(staffDB,p);
// Every pad owns one devices/<uid>. A table can have multiple owners.
function deviceChanged(val){
  assignment=valid(val)?val:'';
  if(screen==='kitchen'||allowed)return;
  if(assignment===station && offStock&&!forceLock)return;
  applyStation();
}
function applyStation(){
  const changed=station!==assignment;
  station=assignment;
  if(changed){
    clearTimeout(retryJob);cart=[];pending=null;pin='';detached=false;success=false;
    if(!busy){panel='';clearTimeout(autoTimer)}
  }
  if(offStock){offStock();offStock=null}
  if(!station||forceLock||kitchenOnly){
    screen='gate';ready=true;fatal='';render();return
  }
  if(!pending){
    const saved=read(key('pending-'+uid),null);
    if(saved?.origin===uid&&saved.station===station&&Array.isArray(saved.items)){
      pending=saved;detached=!!read(key('detached-'+uid),false);
      if(!detached)cart=pending.items.map(x=>x.drink);
    }
  }
  const seat=station;
  screen='menu';ready=false;render();
  offStock=api.onValue(ref('sold'),s=>{
    if(station!==seat||staff())return;
    catalog=s.val()||{};ready=true;fatal='';render();scheduleSend(0)
  },()=>{
    if(station!==seat||allowed||staff())return;
    ready=false;fatal='기기 권한을 확인해 주세요.';render()
  });
}
async function cloudStart(){
 if(!cfg){render();return}
 save(key('storage'),1);if(!localOK)throw Error('storage');
 const base='https://www.gstatic.com/firebasejs/13.5.1/';
 const [core,auth,rtdb]=await Promise.all(['app','auth','database'].map(name=>import(base+'firebase-'+name+'.js')));
 authLib=auth;api=rtdb;
 const app=core.initializeApp(cfg),mgr=core.initializeApp(cfg,'cafe-manager');
 const authClient=auth.getAuth(app);
 await authClient.authStateReady();
 // The customer identity never uses the staff email/password.
 if(authClient.currentUser&&!authClient.currentUser.isAnonymous)await auth.signOut(authClient);
 const user=authClient.currentUser||(await auth.signInAnonymously(authClient)).user;
 uid=user.uid;db=api.getDatabase(app);
 // Persist the staff account ONLY for the dedicated kitchen device.
 staffAuth=auth.initializeAuth(mgr,{persistence:kitchenOnly?auth.browserLocalPersistence:auth.inMemoryPersistence});
 staffDB=api.getDatabase(mgr);
 await staffAuth.authStateReady();
 let restoring=kitchenOnly&&!!staffAuth.currentUser;
 if(restoring)busy=true;
 auth.onAuthStateChanged(staffAuth,u=>{
  if(adminOK&&(!u||u.uid!==verifiedUID))revokeStaff('관리자 로그인이 해제되었어요.');
 });
 api.onValue(sref('.info/connected'),s=>{
  staffConnection=s.val()===true;
  if(!staffConnection)staffVerified=false;
  else if(staff()&&online)verifyStaff().then(()=>render()).catch(()=>revokeStaff('관리자 권한을 확인해 주세요.'));
  render();
  if(restoring&&staffConnection&&online){restoring=false;restoreKitchen()}
 });
 api.onValue(ref('.info/connected'),s=>{
  online=s.val()===true;
  if(!online)staffVerified=false;else if(staff()&&staffConnection)verifyStaff().then(()=>render()).catch(()=>revokeStaff('관리자 권한을 확인해 주세요.'));
  render();if(online)scheduleSend(0);
  if(restoring&&staffConnection&&online){restoring=false;restoreKitchen()}
 });
 api.onValue(ref('devices/'+uid),s=>{
  fatal='';assignment=valid(s.val())?s.val():'';
  if(kitchenOnly){if(!restoring&&!staff()&&!busy){ready=true;render()}return}
  deviceChanged(s.val())
 },()=>{if(!kitchenOnly){fatal='데이터베이스 규칙을 확인해 주세요.';render()}});
 if(!restoring&&!staff()) {ready=true;if(kitchenOnly)render()}
}
let verifiedUID='';
async function verifyStaff(){
 const u=staffAuth?.currentUser;
 if(!u||u.isAnonymous||!online||!staffConnection)throw Error('unapproved');
 const ok=(await api.get(sref('admins/'+u.uid))).val();
 if(ok!==true||staffAuth.currentUser?.uid!==u.uid||!staffConnection)throw Error('unapproved');
 verifiedUID=u.uid;staffVerified=true;return u;
}
async function restoreKitchen(){
 try{
  await verifyStaff();
  enterKitchen();
 }catch{await revokeStaff('제조용 계정의 관리자 권한을 확인해 주세요.')}
 finally{busy=false;ready=true;render()}
}
async function login(){
 if(!pin||busy)return;
 const value=pin;pin='';
 if(value!==LOCAL_PIN){error='관리자 번호를 확인해 주세요.';render();return}
 allowed=true;openPanel('settings');
}
// Separate account prompt. Keep the native PIN keypad and device-selection SVGs intact.
function drawAccount(){
 let modal=overlay.querySelector('[data-account-form]');
 if(!modal){
  overlay.replaceChildren();
  modal=ui(overlay,'section','check');modal.dataset.accountForm='yes';
  modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-labelledby','accountTitle');
  const h=ui(modal,'header','spread');ui(h,'h2','','Firebase 관리자 로그인').id='accountTitle';
  action(h,'back','×','close',true,'닫기');
  const form=ui(modal,'form','scroll');form.style.cssText='padding:20px;display:grid;gap:12px';
  ui(form,'p','','기존 관리자 PIN과 별도의 직원 계정으로 로그인하세요.');
  for(const [name,type,title] of [['email','email','관리자 이메일'],['password','password','계정 비밀번호']]){
   const label=ui(form,'label','',title);
   const input=ui(label,'input','');input.name=name;input.type=type;input.required=true;input.autocomplete=type==='email'?'username':'current-password';
   input.style.cssText='display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:13px;border:1px solid #dce3e1;border-radius:9px;background:white;color:#171c26;font:inherit';
   if(name==='email')input.value=window.CAFE_STAFF_EMAIL||'';
  }
  const notice=ui(form,'p','warning');notice.dataset.loginError='';notice.setAttribute('role','status');
  const buttons=ui(form,'div','actions');
  action(buttons,'back','취소','quiet');
  const submit=ui(buttons,'button','primary','로그인');submit.type='submit';
  form.addEventListener('submit',e=>{
   e.preventDefault();if(busy||panel!=='account')return;
   const data=new FormData(form);const pw=String(data.get('password')||'');form.elements.password.value='';
   accountLogin(String(data.get('email')||'').trim(),pw);
  });
 }
 modal.querySelector('[data-login-error]').textContent=error||(!online||!staffConnection?'서버 연결을 기다리고 있어요.':'');
 modal.querySelectorAll('input,button').forEach(el=>el.disabled=busy||(el.type==='submit'&&(!online||!staffConnection)));
 return modal
}
async function accountLogin(email,password){
 if(!allowed||!accountNext||busy||!online||!staffConnection||!email||!password)return;
 busy=true;error='';render();
 try{
  await authLib.signInWithEmailAndPassword(staffAuth,email,password);
  await verifyStaff();
  const next=accountNext;accountNext=null;busy=false;
  if(next==='lock'){await lockDeviceAuthorized();return}
  await changeDevice(next,true,true)
 }catch(e){
  staffVerified=false;verifiedUID='';
  await authLib.signOut(staffAuth).catch(()=>{});
  busy=false;
  error=e.message==='unapproved'?'Firebase 관리자 권한이 등록되지 않았어요.':e.code==='auth/network-request-failed'?'인터넷 연결을 확인해 주세요.':'직원 계정 또는 비밀번호를 확인해 주세요.';
  render()
 }
}
function askAccount(next){
 accountNext=next;openPanel('account')
}
async function stopStaff(){
 unwatchStaff.splice(0).forEach(f=>f());adminOK=false;staffVerified=false;verifiedUID='';allowed=false;pin='';accountNext=null;
 orders={};catalog=guest()?catalog:{};
 if(staffAuth?.currentUser)await authLib.signOut(staffAuth)
}
async function leaveSettings(){
 pin='';allowed=false;accountNext=null;
 if(!staff()&&staffAuth?.currentUser)await stopStaff().catch(()=>{});
 if(!staff()&&!kitchenOnly&&station!==assignment)applyStation();
 openPanel()
}
function observeStaff(){
 const adminUID=verifiedUID;
 const stop=()=>{if(adminOK)revokeStaff('관리자 권한이 해제되었어요.')};
 staffOnline=stockReady=ordersReady=staffVerified=false;
 unwatchStaff.push(api.onValue(sref('.info/connected'),s=>{
  staffOnline=s.val()===true;
  if(!staffOnline){staffVerified=false;render()}
  else verifyStaff().then(()=>{if(adminOK&&verifiedUID===adminUID)render()}).catch(()=>{if(staffConnection&&online)stop()})
 }));
 unwatchStaff.push(api.onValue(sref('admins/'+adminUID),s=>{
  if(s.val()!==true)stop();else if(staffConnection&&online)verifyStaff().then(()=>render()).catch(()=>{if(staffConnection&&online)stop()})
 },stop));
 unwatchStaff.push(api.onValue(sref('sold'),s=>{catalog=s.val()||{};stockReady=true;render()},stop));
 unwatchStaff.push(api.onValue(sref('orders'),s=>{orders=s.val()||{};ordersReady=true;render()},stop));
}
function enterKitchen(){
 if(offStock){offStock();offStock=null}
 kitchenOnly=true;forceLock=false;save(key('kitchen-role'),true);
 allowed=false;pin='';cart=[];orders={};assignment='';station='';screen='kitchen';ready=true;adminOK=true;
 unwatchStaff.splice(0).forEach(f=>f());observeStaff();openPanel()
}
async function revokeStaff(message=''){
 if(revoking)return;revoking=true;busy=true;
 screen='gate';forceLock=true;cart=[];station='';ready=true;panel='';orders={};render();
 try{await stopStaff()}catch{}
 finally{revoking=false;busy=false;openPanel();if(message)flash(message)}
}
async function lockDeviceAuthorized(){
 if(!allowed||busy||!online)return;
 if(staff()||kitchenOnly){await revokeStaff();return}
 busy=true;render();
 try{
  await verifyStaff();
  if(assignment)await api.remove(sref('devices/'+uid));
  if(offStock){offStock();offStock=null}
  assignment='';station='';screen='gate';cart=[];forceLock=true;ready=true;
  await stopStaff();busy=false;openPanel()
 }catch{busy=false;await stopStaff().catch(()=>{});openPanel('pin');flash('기기 잠금 권한을 확인해 주세요.')}
}
async function changeDevice(next,confirmed=false,authenticated=false){
 if(!allowed||busy||!online||pending)return;
 if(next!=='kitchen'&&(!valid(next)||kitchenOnly))return;
 if(next===station&&guest()){await leaveSettings();return}
 if(next==='kitchen'&&staff()){await leaveSettings();return}
 choice=next;
 if(cart.length&&!confirmed){openPanel('discard');return}
 if(!authenticated){askAccount(next);return}
 busy=true;render();
 try{
  await verifyStaff();
  // Server rules require an authorized staff UID even though local PIN passed.
  if(next==='kitchen'){
   if(!kitchenOnly&&assignment)await api.remove(sref('devices/'+uid));
   await authLib.setPersistence(staffAuth,authLib.browserLocalPersistence);
   enterKitchen()
  }else{
   await api.set(sref('devices/'+uid),next);
   cart=[];choice='';tab='open';forceLock=false;success=false;
   await stopStaff();assignment=next;applyStation()
  }
  busy=false;openPanel()
 }catch(e){
  busy=false;staffVerified=false;verifiedUID='';
  await authLib.signOut(staffAuth).catch(()=>{});
  askAccount(next);error='관리자 권한과 연결 상태를 확인해 주세요.';render()
 }
}
function demoLoad(){
 catalog=read(key('sold'),{});orders=read(key('orders'),{});ready=true;
}
function demoSave(){save(key('orders'),orders);save(key('sold'),catalog)}
function makeTicket(s,list,memo=''){
 const seq=TEST?1+Math.max(0,...sorted().filter(o=>o.station===s).map(o=>o.seq)):0;
 return {id:TEST?s+'-'+seq:'',origin:uid,station:s,seq,created:Date.now(),stage:'new',note:memo,rev:0,items:list.map(drink=>({drink,done:false}))}
}
// The cart is a local draft. A confirmed request is frozen separately until
// the server acknowledges its ticket ID. No game state is included.
let detached=false,inFlight=false,retryCount=0,retryJob=0;
function holdsCart(){return !!pending&&!detached}
function keepPending(){
  if(TEST)return;
  save(key('pending-'+uid),pending);save(key('detached-'+uid),detached)
}
function settle(sent){
  const current=!detached;
  clearTimeout(retryJob);retryCount=0;pending=null;detached=false;keepPending();
  if(current&&sent){
    cart=[];success=true;live.textContent='주문이 접수됐어요.';
    clearTimeout(successTimer);successTimer=setTimeout(()=>{success=false;live.textContent='';refreshDrawer()},2300)
  }
  refreshDrawer()
}
function scheduleSend(ms){
  if(!pending||TEST||!guest()||!ready||!online||inFlight||!localOK)return;
  clearTimeout(retryJob);
  retryJob=setTimeout(flushPending,ms);
}
function sameTicket(a,b){
  return a?.origin===b.origin&&a.station===b.station&&a.id===b.id&&a.seq===b.seq&&
    a.items?.length===b.items.length&&b.items.every((v,i)=>v.drink===a.items[i]?.drink)
}
async function flushPending(){
  const ticket=pending;
  if(!ticket||inFlight||!online||!ready||!guest()||ticket.station!==station||!localOK)return;
  inFlight=true;
  try{
    // With v8 rules only the latest allocated sequence can create an order.
    // A second pad may allocate a newer number before this pad writes.
    // Check the old ID first. Only reallocate after confirming it is vacant
    // and superseded, so a missing acknowledgement cannot duplicate an order.
    if(ticket.id){
      const previous=await api.get(ref('orders/'+ticket.id));
      if(pending!==ticket||!online)return;
      if(previous.exists()){
        if(sameTicket(previous.val(),ticket))settle(true);
        return;
      }
      if(detached){settle(false);return}
      const current=await api.get(ref('sequence/'+ticket.station));
      if(pending!==ticket||!online)return;
      if(current.val()>ticket.seq){ticket.id='';ticket.seq=0;keepPending()}
    }
    if(detached||ticket.items.some(x=>sold(x.drink))){settle(false);return}
    if(!ticket.id){
      const seq=await api.runTransaction(ref('sequence/'+ticket.station),n=>(n||0)+1,{applyLocally:false});
      if(!seq.committed||pending!==ticket||station!==ticket.station)return;
      ticket.seq=seq.snapshot.val();ticket.id=ticket.station+'-'+ticket.seq;keepPending()
    }
    if(!localOK||!online||!ready||pending!==ticket||ticket.station!==station)return;
    if(detached||ticket.items.some(x=>sold(x.drink))){settle(false);return}
    await api.set(ref('orders/'+ticket.id),{...ticket,created:api.serverTimestamp()});
    if(pending===ticket)settle(true)
  }catch{
    // Keep the exact request. Recovery always reads the old ID first.
  }finally{
    inFlight=false;
    if(pending){
      retryCount++;
      const backoff=Math.min(30000,350*2**Math.min(retryCount-1,7));
      scheduleSend(backoff+Math.floor(Math.random()*330))
    }
    refreshDrawer()
  }
}
async function send(){
  if(!guest()||panel!=='review'||!mounted()||!drawerOpen||!online||busy||!ready||!localOK||pending||
      !cart.length||cart.some(sold)||cart.length>MAX)return;
  if(TEST)demoLoad();
  if(cart.some(sold)){render();return}
  pending=makeTicket(station,cart);detached=false;retryCount=0;keepPending();
  openPanel('');
  if(!localOK){settle(false);return}
  if(TEST){
    orders[pending.id]=pending;demoSave();settle(localOK);
  }else await flushPending()
}
function transition(o,op,i,prev,expected){
 if(!o||closed(o)||revision(o)!==Number(expected)||lane(o.station)[0]?.id!==o.id)return;
 const row={...o,rev:revision(o)+1,items:o.items.map(x=>({...x}))};
 if(op==='void'){row.stage='cancelled';row.finished=TEST?Date.now():api.serverTimestamp();return row}
 if(op==='start'&&row.stage==='new'){row.stage='doing';return row}
 if(row.stage!=='doing')return;
 if(op==='tick'&&row.items[i]&&row.items[i].done===(prev==='1')){
  row.items[i].done=!row.items[i].done;return row
 }
 if(op==='final'&&doneCount(row)===row.items.length){
  row.stage='done';row.finished=TEST?Date.now():api.serverTimestamp();return row
 }
}
async function work(fn,after){
 if(!connected()||busy||!staff())return;
 busy=true;render();
 try{await fn();busy=false;if(after)after();else render()}
 catch{
  busy=false;
  if(panel==='cancel')openPanel();
  flash(connected()?'상태가 변경되었습니다. 최신 내용을 다시 확인해 주세요.':'연결이 끊겨 변경을 확인하지 못했습니다.')
 }
}
async function updateOrder(op,id,i,prev,expected){
 if(!staff()||!orders[id]||revision(orders[id])!==Number(expected))throw Error('stale');
 // Keep v4 write rules. The first tap starts the ticket before marking the cup.
 if(op==='tick'&&orders[id].stage==='new'){
  await updateOrder('start',id,0,0,expected);
  expected=Number(expected)+1;
  if(!staff()||!connected())throw Error('changed');
 }
 if(TEST){
  const row=transition(orders[id],op,i,prev,expected);if(!row)throw Error('stale');
  orders[id]=row;demoSave()
 }else{
  const result=await api.runTransaction(sref('orders/'+id),v=>transition(v,op,i,prev,expected),{applyLocally:false});
  if(!result.committed)throw Error('stale');
 }
}


function back(){
 if(busy)return;
 if(panel==='pin'||panel==='settings'){leaveSettings();return}
 if(panel==='account'){accountNext=null;openPanel('settings');return}
 openPanel(panel==='discard'?'settings':'')
}
async function act(action){
 if(busy)return;
 const [op,k,i,prev,expected]=action.split(':');error='';
 if(op==='back'){back();return}
 if(op==='full'){await toggleFull();return}
 if(staff()&&(op==='pageNext'||op==='pageBack')){boardPage=Math.max(0,boardPage+(op==='pageNext'?1:-1));render();return}
 if(op==='setup'){location.href='./setup.html';return}
 if(op==='reload'){location.reload();return}
 if(op==='settings'){
  if(pending)return;
  allowed=false;openPanel('pin');return
 }
 if(panel==='pin'){
  if(op==='login'){await login();return}
  if(op==='digit'&&pin.length<24)pin+=k;
  if(op==='undo')pin=pin.slice(0,-1);
  if(op==='erase')pin='';
  render();return
 }
 if(panel==='settings'&&allowed){

  if(op==='lock'){
   if(staff()||kitchenOnly){await revokeStaff();return}
   askAccount('lock');return
  }
  if(op==='assign'||op==='kitchen'){await changeDevice(op==='assign'?k:'kitchen');return}
 }
 if(op==='ok'&&panel==='discard'){await changeDevice(choice,true);return}
 if(panel==='account'||!ready)return;
 if(!staff()){
  if(op==='send'&&panel==='review')await send();
  return
 }
 if(['open','history'].includes(op)){tab=op;render();return}
 if(['queue','stock','totals'].includes(op)){openPanel(op,k);return}
 if(op==='cancel'){
  if(!orders[k]||closed(orders[k])||revision(orders[k])!==Number(expected)){flash('다른 기기에서 주문을 변경했습니다.');return}
  openPanel(op,k);return
 }
 if(panel==='queue'&&['prev','next'].includes(op)){page=Math.max(0,page+(op==='next'?1:-1));render();return}
 if(op==='toggle'&&Object.hasOwn(names,k)&&panel==='stock'){
  const was=i==='1';
  await work(async()=>{
   if(!!catalog[k]!==was)throw Error('changed');
   if(TEST){catalog[k]=!was;demoSave()}
   else {
    const result=await api.runTransaction(sref('sold/'+k),v=>!!v===was?!was:undefined,{applyLocally:false});
    if(!result.committed)throw Error('changed')
   }
  },()=>{flash((k==='mallow'?'마시멜로':names[k])+(was?' 판매 재개':' 품절 처리'))});return
 }
 if(['tick','final','void'].includes(op)){
  if(op==='void'&&panel!=='cancel'||op==='final'&&panel)return;
  await work(()=>updateOrder(op,k,i,prev,expected),()=>{
   if(op==='final'||op==='void'){openPanel();if(op==='void')flash('주문을 취소했습니다.')}else render()
  });return
 }
 if(TEST&&op==='sample'&&!active().length){
  clearTimeout(bannerTimer);banner='';
  [['01',['banana','banana','mallow']],['03',['cocoa','tea']],['07',['choco','tea','mallow']],['01',['choco']]].forEach(([s,items],i)=>{
   const o=makeTicket(s,items,'');o.created-=(4-i)*63000;
   if(i===1){o.stage='doing';o.items[0].done=true;o.rev=2}
   orders[o.id]=o;
  });demoSave();render()
 }
}
function trigger(t){
 if(!t||t.disabled||t.closest('.blocked,[aria-disabled=true],[display=none],[aria-hidden=true]'))return;
 act(t.dataset.do).catch(()=>{busy=false;flash('연결을 확인하고 다시 시도해 주세요.')})
}
scene.addEventListener('click',e=>trigger(e.target.closest('[data-do]')));
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&panel){e.preventDefault();back();return}
 if(panel==='pin'){
  if(/^[0-9]$/.test(e.key)){e.preventDefault();act('digit:'+e.key);return}
  if(e.key==='Backspace'){e.preventDefault();act('undo');return}
  if(e.key==='Enter'&&e.target?.tagName?.toLowerCase()!=='g'){e.preventDefault();act('login');return}
 }
 if(['Enter',' '].includes(e.key)&&e.target.namespaceURI===NS&&e.target.dataset?.do){e.preventDefault();trigger(e.target)}
});
window.addEventListener('resize',()=>requestAnimationFrame(render));
window.addEventListener('pageshow',e=>{if(e.persisted&&!TEST)location.reload()});
async function boot(){
 const markup=ARTWORK;
 templates=new DOMParser().parseFromString(markup,'image/svg+xml');
 if(templates.querySelector('parsererror'))throw Error('design');
 scene.append(document.importNode(templates.querySelector('defs'),true));
 if(TEST){
  uid='practice';adminOK=false;station=read(key('station'),'01');assignment=station;screen=!forceLock&&valid(station)?'menu':'gate';
  demoLoad();render();window.addEventListener('storage',e=>{if([key('sold'),key('orders')].includes(e.key)){demoLoad();render()}})
 }else{
  render();await cloudStart()
 }
}
boot().catch(e=>{
 if(!templates||templates.querySelector('parsererror')){
  scene.remove();live.removeAttribute('id');live.textContent='디자인을 열 수 없습니다. 압축을 모두 풀고 RestPlay-Game.html을 열거나 배포 폴더의 디자인 파일을 확인해 주세요.';return
 }
 fatal=e.message==='storage'?'일반 브라우저에서 사이트 저장을 허용해 주세요.':'인터넷과 Firebase 설정을 확인해 주세요.';render()
});


})();