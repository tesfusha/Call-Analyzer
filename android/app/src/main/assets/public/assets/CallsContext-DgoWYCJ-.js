import { a as __toESM } from "./rolldown-runtime-DQp2zzRu.js";
import { An as require_react } from "./vendor-icons-DkXSjauP.js";
import { A as reauthenticateWithPopup, C as GoogleAuthProvider, D as getRedirectResult, E as getAuth, F as signInWithPopup, I as signOut, L as updatePassword, M as sendPasswordResetEmail, N as signInWithCredential, O as onAuthStateChanged, P as signInWithEmailAndPassword, R as updateProfile, S as EmailAuthProvider, T as deleteUser, _ as doc, a as getDocsFromServer, b as serverTimestamp, c as persistentLocalCache, d as setDoc, f as updateDoc, g as collection, h as Timestamp, i as getDocs, j as sendEmailVerification, k as reauthenticateWithCredential, l as persistentMultipleTabManager, m as writeBatch, n as getDoc, o as limit, p as where, r as getDocFromServer, s as onSnapshot, t as deleteDoc, u as query, v as getFirestore, w as createUserWithEmailAndPassword, y as initializeFirestore, z as initializeApp } from "./vendor-firebase-QkE8cfqz.js";
import { h as GUIDE_SEEN_KEY, m as APP_VERSION_NAME, v as UPDATE_VERSION_URL, y as WHATS_NEW_SEEN_KEY } from "./backNavigation-CCWT4frs.js";
import { f as require_jsx_runtime } from "./vendor-motion-TnwEVXu1.js";
// src/lib/soundcnAssets.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var SOUND_CN_DATA_URIS = {
	"tap": "data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYyLjMuMTAwAAAAAAAAAAAAAAD/+1DAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAAIAAAJxAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr//////////////////////////////////////////////////////////////////wAAAABMYXZjNjIuMTEAAAAAAAAAAAAAAAAkBYYAAAAAAAACcU7MYgYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tQxAAACghZUlTHgAGDlWufHzAAAVWgJg3EszX3mlF95pSk7enve+GBDEMNMg4R8BLACwAsA7BVjjOhDEMQxWKx5EcJwfB/KBiU8/wI7QH+BHaA/ynv6PB8/LgQEMgD78CHO/oGiAIBAQBAYFAA1hDi4z22DmJ7Et+PSEd1f8Y4PmLI5uDYKAWyCmBlSZJ3gAmD0RBEUDS/HKFzC5iZIr/5FTIvE0Yl3/8ipkXi8Yl0u/xEFQVER7/WCoiCoKiL/4VBURPOqgAQuacbblgZh//7UsQEg8aUBv9cMIAgAAA0gAAABIKqErhFDZUNQ7PRK4S8s8r1HiuGlHuSnenrcW9yvO/PcFflep5XqPKfrO9NTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV",
	"tick": "data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYyLjMuMTAwAAAAAAAAAAAAAAD/+1DAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAAMAAANCAH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v////////////////////////////////////////////wAAAABMYXZjNjIuMTEAAAAAAAAAAAAAAAAkA4AAAAAAAAADQqvy2UUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tQxAAACXQBbXQRgAGPIa/3HwACzTAAACALLg+OLg+D4Ph8EAQBAEATB8H3+D78QBh/KBjEAPg+D/KAgCAPg+D/WH/g4CAYicEAQd/E4Pv+/6gQBAHwfB8P/B8HwfB81sJJbfxbZBGEgkCAQCAfryNX8XYGLdDvUnRBnLWuF6QBkxNcXKcANlGI5ukIWHJDGpOtWvyaEdBt4yy9Bf5GskRxOF5el/ucNkVlgvVf/rZKs1RRLv//5dRR0jGePf+kiCwdsUoAUAFpqdrjRkqHIP/7UsQFggtg/R68xYABYyBhhGWKOAwjE5d+zP1/PzKJNByO0fa+HONiUTknIklu4lB6AdDcPpoeckPTrBCEU7u0SNRBCsbS11Od5qdLTtT/xbOuW//XCX/vptS75jaiIgZ1grquAE9GtnK1pUcBq/fPjV99RcKKwTf/kqG4mgnVkRf8HQOQQBwKQ58elmCDUf/IJslZiA5GkMVv1TNQ2fm3+keRzbO/Qud+riUHBjcBQCAgg6cRNyDOtf3f/65S/QMVAI4C1DL/tlmiUTnl0czM//tSxAmDCzj8+AEwU4ETIBOIVgsRskk1XJVMtLr4hgClAQlIhDt7JikEpOSj752hk+SYwlH1dvT5z8BkfXW9My0uXat5o3sbCv5UMUKJ0DCkAhEInzwNZYYe/6gZBABQkJih2dFVPoqoqKioqpb/9UytnVxiSh5GoahWIA/lAfhJHIeR5E4vpIUyUpF8vnC9z53NVP/////0djFDBQoIMWpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=",
	"toggle": "data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYyLjMuMTAwAAAAAAAAAAAAAAD/+1DAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAAcAAAaGAD8/Pz8/Pz8/Pz8/Pz8/X19fX19fX19fX19fX19/f39/f39/f39/f39/f5+fn5+fn5+fn5+fn5+fn7+/v7+/v7+/v7+/v7+/39/f39/f39/f39/f39///////////////////wAAAABMYXZjNjIuMTEAAAAAAAAAAAAAAAAkBcAAAAAAAAAGhtSg8H0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tQxAAACDBHXnTHgAG6MC0jMTAAAAABcnb3bXr168wMDAkCQJB4hgDgZAbg4FBq+/73vd+/fvwcGg+D+XB8+IwfB8/8EwfD/4Jg+/8uf/l3/y///8EKFQAJgAFQKtL+/+giP5fpyRxuI7muQVAH6O0SmVge8rIGJO3LiM6OQCyGikw6XDXgiObNkYJ8ugRcc3WPkPG/LA4H5fLPl0cXnCKfL5A/sRnqJj1aZf9PQIp8w+c83+/mr+df1fU3qa/1N6s70ZCKmYdQBDFb57Mhb//7UsQFgAvllXPc9oARdimtPBZAKAWByochosaoRi+T5mdkprVcA6iWNpWUJy1B9aKQVAL8Zf/ss4IUTp//9i6DkWy/r1UlJpAl1mtvV3U6jISYWtk//2SIav//Of//Rf//usoL//1JGd9/XsACIEFIwDEZCevHEoGZwX2gRafHigQIBtPPN3dFNJakepML/DQWig1L/RNReijUnQ/WyjQnjYfgxe6LPSrd1Pl2kI4IWktNf90qzg3q1f/5l//863//z/+V/1IIh4ZgAyBESYBs//tSxAUACzUDa+AxoVF8Mut4BkQoUwKhQOZbH+z6dBEUdcrCXNuZHXWk638yCjGSkylf/YfQbgwJkxqSpsUDEuy+p1s6QJ90UbegtHUFch9qlUFtaRBPUtJJkFf8x/1/9n+z/IhvbFQAGQBci2JJqdByMHhLHoDzawfqYpABGLqS2y6gcPJPqMzwN1RJ2o62pt1TUWkOANfroLbpImIaKVd+ozdFt8SIiL1PUipn9pkLK/9L9i3//6z3//zrf/+pP//5lQq5mHMVUfpX/bG9QGX/+1LEBoAL2XV3x+FQcX6lLXj1q1aYZtlCeR5r7c4JO7Bg5cUynWjoZjF6IpOUWs/jIUmV7nlyAWCRTzjDwCpAyuZPW0+xrnlRPM+v+oyLtop7f+Krf2b+hN//6W//81vU9/+g+/5IHlmdlIiq/pv86PA+oqGqp2536mVWmVXwoNH0riJylbatv51usKSeuN11vO60UxTW+v3TTp3e1jrbFovDEfmx+1z69vaLa+2weB4a/Q43+i1Y5SEGltv/qbryJ//0//LKF/clYDcTsIH8tv/7UsQFAAts+T+njVRBNpMjSDeh0DBGK2Oa5OZHYl0cpw7zrMJVaVSEHWyQIbL7KApG1Vr05SAFsIRAlKMupvU1upKTEQYhSj06jvUeksx0JqznqYAcOG5z9Wfpf6D5//qPf/I//WwgAiGNVgY6ykaxmAoSeURfjjBug+hVD0qpWwL1bXzRQsdfbcCwOh4C4aOlmnb25pvi+w6PNgFSp3YV4lALsFYaX5VeMDrfpb//g1U/6yABAAABgo0tTjx7dDua56zYkoioJmhqTTVJf8q0//tSxA6ACpSa/SgsRcDyhp5I9JgAMVjFqjnM7G+2atDMokSFiJxYq6g8wiiFRYnAzN61PQHFnSMKCyDJ1TUSwtQdbI69wqskiKSNTUAIzYC6TgNiQONJGnFFxaqmndrhLAZIOFg8jmp7eBUUIFJJDKnz1pqrPPUSAq8k9X6n6Msp/9WpWhSuMVqqAEAXBSiEDrCAyEpMhtyJWrSBwEgkLCwfAQsLCwZGKFmmYsLJdFmmahZOLN1C3Fm8W6m8W6m8W6m8W6hdNQsx0WF04szUL9v/+1LEI4PI3CC2J60iAAAANIAAAARMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==",
	"switchOn": "data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYyLjMuMTAwAAAAAAAAAAAAAAD/+1DAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAA8AAA0OAB8fHx8fHy8vLy8vLy8/Pz8/Pz9PT09PT09PX19fX19fX29vb29vb39/f39/f3+Pj4+Pj4+Pn5+fn5+fr6+vr6+vr7+/v7+/v7/Pz8/Pz8/f39/f39/f7+/v7+/v7////////wAAAABMYXZjNjIuMTEAAAAAAAAAAAAAAAAkAoEAAAAAAAANDpLgd3YAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tQxAAASOVHC8CEc8F0saIQERvIkKC7hSJJSAACwAwDGPO9yn+QP+D82SlLMfH4Po2SyABa/mN/8YOSyH6cREd/iFx3c6f/wpuBmaFzugt5BYfiAEAQdBDy4EcDmCCAEMlICkvRsyANgfH0S+wHvkQRSGjRRU+NG+gDAqHcGcxaiPwTWoM2UboHwRrIFEsY/01UT7naxA6Ut/LvZhEjziiaH5fOKDr5U83f3D/95mqoCRz////lBcpVCAKUdm+0aBBRACCn3taxl/Qt5TxEQ//7UsQLAAzY0yeivG2BcxfmJp6wACNp14h27GlqxXacNNmgqVXs57gZy9v5U+Qcy2erG/uooQrxCp0JcMgAeHi2AYIW4QZs4UKgYGeHHHLDi9JBQmOKyHnBPY3kwuQOe9itxD85pYaqqmUAGAHILAjL7gQUPUqPYHAv5c1MdERQnkwD46oHZK431qnz4+QgmtwaFbigkG6TJenzy6K+evY/64Pv7Zpr3U9RXFMrQOj1F1vOSv0kMmzGt6Wrd5ynkGbJJbLW7HWhHYhSEQAAAAAX//tSxAcADDmTbbmDgBF2orB3hoABl5J64cdRy79ukpId13G3nYUucw+dyZ6jRR6+/GhpMz5ivMGjOc3/vJiODtwTE//+JYTigWBIf///ID5NyFRu////uNGLDdD7f////7Me5McMeYTe222222tAEt6xmNS3GOHLDaRh4LRCFnFVsPSg+c1Y4lSDr9mmv2tv1/jqv64qDpU2IZf4aVqemlGc1a5q4b4Z1q6iv1RuY4ua+WklEdjFhdBcRQ2b/FW/8jhX//xYKszNuJmHKNAAFsL/+1LEBQALfJtt5hhvAXmnrbzDCeDRALwdA2gGgOhxLqLSCmMhljYSxIDcpYVUZVTEbKnWpWS+ae5kh9hPCeGv76GSMQCHjNaGoUARwJm1pYJzRMxlzA+wZJtLNKGxI8wuDYyne+4t/f131yx2tAAyHJXOAqDIjCop4XTCJAgIBPL6XnkwlENkmd5QI+reiZjkebaRUfsaR7qxnVkk6oDHBiQyjJ076OVA47aq4bzkShGdfRC93l+7nKm1UVkbVtB6n+j6uup4mWZmVC+gGvgv4v/7UsQFgAtZKW3HmFFRfSSsuPMN4ph3ok7ELqlEhOuD7jPVyqIz1gLucEBgi92Qk3Xo/f6k+Mv6djt/GRmRcQddQnyOxDVaXvq1tlI7aOX7K9GR386M9Xeb0ZphT87i6JNQaq+gIiXh1Qh6AC/06Q4gyFkEfnum0uh0M0jPQhiZ9SGlKN5J8aDSHgmkBm8/zEl163KFQHz4/Wyv0/tBog7lTv0LkzMUNrvYXluasLUqpfLJ/+///G2/CunqST5vOl3evSkJmYh2RCSZAKcmSYWC//tSxAaAC51laeYMU9GDKGv4ww5boLVgfujce1K9SPBtg7zXzKT5fBFokGRQH6CjJjPjtXZxky+3ndL9pKtJJ5d/qz4x/M1Jp9IjytrQ/MUwlrFL/ZjNfsR02+jL/K9NalGv69IM8REKhhMAPzPQdQ+LZqYEMBgJiAT22Q56dOzE5Mv+tSwDnrel5x9ZmLM5m8wCR/6qLSafSrAgrIHvFr/c7QT/rPKjQ6Znicsj//3hLCJv73ZDPrsONx//82GI/038q2RdBld4hzIWgBvgjbX/+1LEBYALKT1ZwTBlkW2k6fyDCxi9WHwxHkniDcuk/tL/ydQ+CuLZfXo4EJZstnub0IVnZs3DJu8EhA4EMvaJY76zKYIzxCfahu3eLjN//4puWlG/p/Sz6xN+3/hxnW+IhCbSaq72SIiCAAFOKmmRaerPAMHTWHfmmGHGniySg1vHdK8XP5xtdntWkJ88vF5KRKTZ04MYAwUDBgEOTml/ujrbBskKT8EcMKBgiv2V4Z/66AtH+jifoOXyn9R0cnm6zN5jNtEAGzmvleTBVTxIwP/7UsQJAAqpJ1HkGLxBUCTpPFQKOKBYReJEQWa1TkcfNSdsWJNL+f/RVafuGiVduKrwygUYBwpB9jc743dJvpJMtyK4TFRS/ckw79TPytv/ITzILekSb/rAAB4u2MwCAAHP+7RWJAzB9nICMeULCHWPFf15NsbF/vX9sNd/smBQqXav5YGwIHj6GiKeScXRXjLS9RogjCmKIVynKAvuVFY/6o/X/nb+DL5UU/oqAA6MqnUXUAAfvydlIVPnGjFmo+Xpy++m3vEBAWT2v1IZ0o7S//tSxBICCjFBSeCkrsEuJOg8dItQzOfjRMYHA+LhwFFRYhTt2UoxTCBoeVOUWOqbZzi//sn/qR19AMKv/yjDe//+gJdQBAABo//57Dap4caRMM0Eq+ccxZ1T/5q7yqldTLXX/jYwTAgzZCYyeJ5/1mnqyKPYRkCOQqDCjClGqdTg1an+5v/md/RQz+VT6QAALcwIAAABnlWSTVJ+o/kXiBX870qieRr/6/0Y+jB8kQwtEnf7gWNR0DqAckocB6PEPRR/y2SBLQ/PNE5H9Yy5LCX/+1LEIYJJyOU3oAVqQTedZfAEPfAvB39FBQnyrZWY+kCokhUILEjpO6GhCCR3k0damrX7d/4dC9+PEaXEBxAev/UxO1KKQaLGujoc0tdiz//9yJKyucmI71Q4R2/DW9jSKr/w3iPVsS9p6XbvEtUAAOECqdlVrSx/CyP+gaHzJL/5zzo5I+iYuOI//NH54rbEQgfqFsp5Jvrif//6y10O1CWcxH0NyUuS5HM5f1/etVHuZcnpLF/o6f/9G7UDFiAAIHZD/CYGM9DAKMOOO3N+rf/7UsQxAgnE6SkANe+BMZyk6AK96P6q3UqotEjf/+UfitJYWCMcDOpYm26N///BX3FqiN6GP2K0CqNjOf/+MPYEOfkpU/dwh/96O/9GhQBCIAAAU9AqjecRGprt/5/lC8KkywRJ/4XjeUA6znKUuyCSOvnf//7yLlLqhX5YG2rXCUqtff//Evg77civl2E38yuKy8zvd+jJMhevpkq2ugu6Xot60vMkpsSrIo/KiKBADYIUdwHYUjFFiv+bMsYUfB5EipyiYkDiA1vhYRROupPl//tSxEGCSUTlIOAd8UEtsGNIBpY4t/VGWf6M+szUy/qot8zY5/+NVQAAAACwB8AA6r/ZFtWlSSfUpfTc1ZtTrRb/OAQwxTIQE2JIsfCLI3syC6I7aIHr/kmFeqK5fmpSRWWh7f262ez00bQ/66DPz8Qbgl9nZJs/ZpzStqKt/qMAV4eQxQATG6KSS6KJUe9LL1IomGoxHiZP+Zoo51qjdBLmE/02M2Y65UgpGefnmOtWfWhk1uZnuYfolCk31kLmRGzVIDv92f2Up7NVmyG12VX/+1LEVINJOYMbwDSvwUIwYgABNmF+gOYaENBu00602mb0PGSjhJ6CwsHqi6naWQXq1HFLilUdSVVzFS4sjIYWTaK0OKuWcnUg07VKx35fhN41OorADh8qLpqpyJnN0ZDOH8SBgkAiD+IOA3+B4lQqt+pBBT8xvxOKH+OGPFR8cEw4PiU5UH8jJGcWEm4dEBrQuDDRRCfw6/7NANUAIAf////fiJchEyQRMKJGTJmmZi/SOjiGoKZSGkk3z7MYs1AvGbfzUzRNuVln/VLrVn5A2v/7UsRlA0nRhxIgQLNBFzDiAACWYNtSl3kuS7KFUiw/vtDiUY4kni7Gdxq0OfJMqsnE5/+c+DyOf/9kYktRuQCIgIgF4Snyl18xtDf1+n+a/zGm//zGQBjh1ppvwrNRChX4mGojCT/sal1Y39U19SjNAI1UvnrGNShMZf/6wU6quoCgEdqsYUSwUkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tSxHiAS9GJCqC1PJEssKA4UI/Jqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=",
	"switchOff": "data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYyLjMuMTAwAAAAAAAAAAAAAAD/+1DAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAAoAAAj5AC4uLi4uLi4uLkVFRUVFRUVFRUVcXFxcXFxcXFxcdHR0dHR0dHR0dIuLi4uLi4uLi4uioqKioqKioqKiurq6urq6urq6utHR0dHR0dHR0dHo6Ojo6Ojo6Ojo/////////////wAAAABMYXZjNjIuMTEAAAAAAAAAAAAAAAAkBgAAAAAAAAAI+ZyB+m0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tQxAAACEx9HkeFkMGyqyd2mKADECAH8e973ve9KPKUpAcE+DAACA6JmBDGBf2McYxjHTk4hjv7f0Xv+nBMK1bAIO6wfPy452/lOxf+H/BDrl//8ofyAdkjITbIVbbmbWEoOkx8VjkxHE5IIn8sIoMCyJZU8hISUlOOOOLly5d2Zmaqj8xixKJQ8i5G1JDy58/MM//liImodT/rX6GOxQ0yZz3MPO3NdFdZ56K6p67mGHXuZZk3d1qh6lj7+dCfk3VAAAP/NEyPl48BCBGKRf/7UsQGAAwEv2G404ABeS2w/x5wAGJPqekXB9NFlRcE8HwOguiYsFUnsMkgXiIIwzbEsVlyBR4+UAqfY8bu6RggrXbkBxu5FkT/cmjEGceGzhZfoDDwJsYxv1AgA3OOC71lf9BT95JpBf//66u7kFUdKGYDAxEAgGHz95kc2Y0AzmrHwcigZorONGNZDDQnAeLyRdTs+YOEGnLNbKA8Zo8b/2JpG5OlGT+TEhuyzl//8cIEG85Ft//0MY8buefa+t///kzPk/1KCalmQyEFEUb9//tSxASACtSTcdz0ABFzEuv4B5hwhTpkjuBzGMniQua6UCRYI+lChwPLJvK2q70zXExBxR2kQLHNx8cT1zFNE/5StmCIisYVEt+JTqAkiIjTbvHrK14lu4NCI8vpdCZ0Su9AB1tDGAAAAA5s2I4e6ihltalk4VhqlhR1LtW/Lqm8GM1esh20mWmGTXyZEYSRelbvfPtxzX5SSezTWOSgKHgESOLacAqhgTEQaJ0bFmXAwI1wGEHkfBoh5XJXU8R1AAl4VCQmSi0nEkaZITWTw7f/+1LECIAMTMNt4DzFEW+wa7wGCLhoeUD1dm9VJDAVyI0zcrE8cUr//5rz17sd/OIPG/xzdw/W3WxDf/v9jVxrCe/ffKA1Io+QagWY80ZPMkj4BMPPhGVBZ4Gl3kKVS/Ugi7ywNn0gAflOoKIAAAKrpKIBhCEqwC5YPTkqtQRrXv09pWsHURSssM7SlKBgChApjHE0N1uznVnKgp7qctBDSatqS6lLvLK26PbImRczsratruxLXbezf///3ahFz/xSZNUADLs3AQAAC8PAmxaV6v/7UsQHAMvwp1PAMQVJdB7puAYguHIdk4+VJiuhEmPFLHcPxJNSo5GP8QmCYAMDgabzjI/+jmVSiBAvcJg+UVEEZ6qN7ajSEQ4Cw3nX6bteVVmdb6VYbfmAY4tRX3p49//9vd///8AAfKMAQ58vg6yh8XgZR8JxHPyzeF2y1ON7ZDtQ1bJGC1JnihgBDVBdE2KlHjv8hNYY2nxoKbsSWiihSLNR3bVHN/S6681NbNbOY0L1I5Qgg6qJWCQzIAZoEOovdrUACJcmBCAACP/9o8jx//tSxAaAjAD5R8WkXAFYn2i8tIuAndESFxqQ44G0tHM9COaj15tNY7V8xUJpl47AS7XCJOHQPpBONDrV/+3V5WSkAv0Irl5xJTVGgoTrIvM3Od6mOGXRYDdtJ2BkvnmDYDDc6CpB9hUAAHhWBSAMH//9bEw+AhoIARB+WHg6XxLBcIGuPiF9EsNVuLcGILgKB4Ic3dotVW/lYub6rWGuoCpd/vJNSAXtVbvXuuahhSN/p5nONXryQyWmArW7yyoAbaUNgADn85WjxoHBskEAlsL/+1LECQCLMPM9g7xPwYoephEmF4CEjdQDl/x3Hh8Pfi9ns0rguZvaIqBJXZ4qJgUX7W5r9f+1z0/8F0qdZhKl4772E+fKECebRyvXW1C9Ef+9Gg3CreWxLfv7vqAAYqEH+ptzQaNImQ9cNNDME+XHoj4RZSWsmCBGpmTh0zZQuhcBDATEASAtWKYppMk8NcmuYkVNebgeh+Fcag3JVl3zDYAjKVkduiZd3vVH9GTFmQTDrFtFbLTr11bP9ns6KwABKx5AACkhNeaP4Hi4IoTnT//7UsQJAgpAqTWgMalBNBTlbAe1UK+l6BN3StZTG2Ynio/k4opHQOotyWKHkqUf+ViXPWOEdwnxDZDSUgXcjgOhQ1wmfUp7x5LOkayUTXRVPu2Wf+hsRw5iDAuytSeUYxVEWtRJhdZTrU6LVmqSVFlIrARoOMTEXuoS4uv/jSF9LcmsXjkyzAxNVVPqlSypkGr0kSSGWk3Y9EVR2b/Z7J236Jl4BQEBFQEATAcj9FxIYAKHoCxy/38SsQ9ZofflD1WZBFhxhFR486URhn/x6sXt//tSxBeACTSjIcChrVEfFODQcK4YnKKVGozQNVB0e50kS/0bFuK5Ku3kfmf7L/io22QAI7JNS9ZyKYD4DgDhFFouEWVcmFbCBEDogQyBOlu6pG0t//0h3Jk2uEYlhs42tqJ3ES+SJfX9y3FluDXb/sXt3TxY98RVWEAmqGTLLUMmVlDLJpTq1k0kl4Tc0hWTXYbPEwpCwKg8FwrHAzPH3H3Aka+KiosJDX///////+sWTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LELIPHIGykQaWPAAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==",
	"success": "data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYyLjMuMTAwAAAAAAAAAAAAAAD/+1DAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAA0AAAtsACQkJCQkJCQ2NjY2NjY2NklJSUlJSUlJW1tbW1tbW21tbW1tbW1tf39/f39/f3+SkpKSkpKSpKSkpKSkpKS2tra2tra2tsnJycnJycnb29vb29vb2+3t7e3t7e3t/////////wAAAABMYXZjNjIuMTEAAAAAAAAAAAAAAAAkBlIAAAAAAAALbHuBdCoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tQxAAACkwxQlWhgAl1G2y3NKACAAYDctTWowEnGBRoGhwph0JxxnBpBSiMtVvTHUHXe1+H6dEAAAAABEQz/AA8fmHhgAAAAAHh4eHhgAAAAAHh4eHhgAAAAgPDz/DAAAAPf//+AAAATZWAwIBQKBgMBQAAocaFQvkK4ZEPRAh7Ki1vi1/zhsjVqpZyU4AGgCfAKiCBu/ADCBBtBt/wXgKQFIVQbf/ESRD4fKS//kqHLkX/+aaQnHD4hHo9/6gaEoSBoSoApiRAABgAQBkYCP/7UsQFgktUdST98oAhagujpf2I0CA8GCKg3RhDIQ4YaKW9GtDiXpg64QcYJSBbGBVgUhgMgC2YB8AfmAfACJgB4A+t+mpotKzGAqD4tEWO0YDYmLGMJAOvQuX3IOgzW0RaFBxIJTyLAKhgJwAoYE6AzmCxAhRidIhOc56K9GGQgeJgkAEAci2mgqJkR0YuWmLKLKJeVQwgMKQ0sMUKymO2/N4Z4ifCUJCyBp9kiz/9dXv+jo+i/7OjvRzevs2WVQAAC+5ADIwjMDFQxapzQ2SM//tSxAiCS5hfHy5+gkF/i+Rp7piwJzQmzToxewwZMFDMC0AsAObrAyqUDaFgM+HAziEHBE1oLakg2gXDetRcbUb2fqoHwQ5YEBhpqEFWViiLrhBfan+r+j/+/1XfR/8eYQlVNGEgA8YCgHwBDFMUMUEx//BzacfuPZGZPje7OVQTOEYZNHwAMcA0LoGHAPGAgDFrILuyCVv+/7zuw4D8R1Omn4IEDwMZX5gDBE7AOIzQICBa0qQ3Sr//////////SlvQAyUOzKStODQc3hwzPAX/+1LECAILQHciTnjDyV2GI5m/9IjxNzpy019lEz6cxiNUUeAwAQDDEnEVMOcLQwTQLDAnAELSoSS7NRlLu1Hacp3p7YKl3VRIkS2qS/7VunVv/7S1HV3UV2X8x411+g1AAAlUGGgpjQ0aKVmvPR6OmYQEFTGi1pOhkVQV8YNcFsGZl+GQJHmFAUGAoHpaIFrsceA5BLqbdKAh0qMAo8NVnW937P7/bu76v/ej/1fl7U1pv2aKPVUgDPANIRAFR+YENxhdhmMsoYC2KqmFCT+Jgf/7UsQNA0yAcRgufqSBdIVjAb/okMggKYKyBbmFzgHRgvwBKBosEAscQGB8CIIhpwnAcglTL/////Onv5CyxypB1S0xCgqgUo8Ws0wr6qVttiqLbm2KfI2j9Y1SKHOrNeAgMSmPgBnQabWYHqRJhDYU4acsrXGU8gaxglYXuYQkHNmBmgZh1pJn0BiB5ZpSmJSmLWVhcn0/8x+pi2NQWWVsTk3GWfR7Y9LWJ8Ls6yE+LouqW+zo12vsknjWqgQAAbdpowACUAMIT0qktDAsBOMB//tSxAoADIyNK69w6WF4jai1zR2mwB0HABmv+5wZxQ4xgzDTHOp8aRZoYzwUDDBAWKwc67DwUAFqvs4jyQ2qd57jD2JzUsCSoiFgWA8Ej/lCakIEn7q9z1zBw86P+/////////1JgAW7fa1sABGmMBcCGGw9I0tTDxNM5JcywZzLcSNqGkLAY+TKDYZ4MRjE6zU0R8EBDKC0BojBL+QSg4DGEqgEKirIk6mTtm/T4rCs6CYFv/QuVNjr4TYDCVSz7vcq2gAAGSjQAAHgcX2cFW7/+1LEBoIK0JEhT2zqgVeSI9ntCVAKACmAOBQYDgNZiDgeGPeI8ZIrSR/RqVmQKGsc4smmlxkwqYWAIDXPj8ajPmo5prnOEJ+/T/ocOhJ+j6IZ+VcYI/3/9n/T/1/+4sXIARBAtYUDLOGAOAeYDwFxgrhHmL0BoYxQHZi1tAn363oYyYc57Ihpz5ihBadFRFdgcsl82bgD4Qf//9BP9GsY9PCRqFN6IdI/7///s2dPR6u/d/2VAAAACjsgAPHx/WtLClwjBQZMamg4kKTH8EVMhv/7UsQOAEsIPx+Oe2ZBe5JmKd2Vdhwc94lijHaDvOFZDQC8zEKAQasp9WBTsuljrO5LJRL4fdt/2vCfKAh6j/QWAjMG6/5K6v5X/r/6tX/f+8oABXGkVgBnXBIBhUATC0RQSAIQZZiKFJkMkR+FHJiaCYGFjOnY8LiOqGjV2kz0XBRYMAACEH1ZO5cXypIbjcvp7UNPpz/ghhi6G8ics1wj8gNEB/k3ojSoULOJ6iH0KnaAAi49rAQAUCapcECAzJGTFC4ZY0W2JQhpWRqzBkSB//tSxBAACyydR61w7XE9E2Rpzx2Qkxxl6x8SFjoQAwOTlTBbnXeW5Ko1D17VNLo1atf/ySo4LkuDRYeBMEOUDceGehb1Zs+s66ki7P/ygAABNVoAAFYs/96rW1gm7gQCsPCAqHBox8HzcNgOcsOsxOwHAED4IAGhQC8HAJF4oZpsdPNR1Mfo8dZsDQzygulSXR/X/0KMR//b//s//12ACsE7///tPy04usIgBRUBQQAamACEwYGxz5rjOCGE4FSWAKhoYMzBjrg0aRV/SGj46/7/+1LEGYJJrGEcL2xOQVKTo5ntlci/4Mb//hzZuTY5b9Sv/6tH/ikZ7kPTz2nptUGVSsE7//91I3LImpgBQAzAOAaMDUFcw0CADcgYBMPgIAwPwNTFRsx4iOJAAwXa5Ddy2HGFyKYUOhRz/yhn/+knXSTjZOm//le+pXq1P6fu9n2fdWgGgAjdEAACgKOfnXp5XF3jajPJ3gICwCFZiWXh8OdRhmAJhaHZ1qBqDZ0bZrQBnBxdhkkNu+4l7dvQNK0GGlXwhSgRQOExPutOyF0MH//7UsQmgEmgYylO6W6hJo+pNP0hn07MgD9NtCO9avXtdCPATqdUL1sSyNqCsJZCACJuGxfo8rE7Vc6U82xVvE5VNZC/wNhYkVFbLDlYZ9blVpbakTnoYFSoRj/aysrSr5ACvxyJmH+yik3ny7TyzFmBjiIPqXNXMaGAybLzQgkSLYI1+WA3FzIqz4hUjLeEqaV7RJt5LaokeCW8QbHuORzHJRt3xN/t7f72f/1Lpp7IACkcqAd38ZBknI6tCUqOTGi11o+sNIiphxagJ4Z4akIq//tSxDkACjiHHkzxDkFGkOX0x6XE5tVsYsyRbHVUOLNWriqGCJFaHFmaRNKoc9rItVOh0TCUJB0SlXYhc/rd/////XnuRXUEglDoUiYKw4HMBBgbOCxBMgmhlTRpRZRZpRZRZgOA+GTISFgZFRURhAW1iwsLCwuKs4qKiooLC3qFhcVFfxQWFm/rFRX/FkxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LERQPI4EKwBiTGQAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==",
	"chime": "data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYyLjMuMTAwAAAAAAAAAAAAAAD/+1DAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAABQAABEjABgYGBgkJCQkJDAwMDAwPDw8PDxJSUlJSVVVVVVVYWFhYWFtbW1tbXl5eXl5hoaGhoaSkpKSkp6enp6eqqqqqqq2tra2tsPDw8PDz8/Pz8/b29vb2+fn5+fn8/Pz8/P//////wAAAABMYXZjNjIuMTEAAAAAAAAAAAAAAAAkA0UAAAAAAAARI/c3tJoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tQxAADCJQnGGTrYkGGk+LF7ZUQYZcbaZ0B3ppt+YFacViYYrHHpYgIiYVU6ahBEUmLFsHwfB8HwxBAEHa+IDlcn/B8o5wPynOfREHt63+yIPX/9Cz//OSbgQmHaFiMfMAIANZ5hNCUmg+QaYBA2xyzOZyTGFBICAlhV1PzTCJiqUqqPX/9SjQaSW55XOVnqPfKx/7JGYuUy6SiLxgsdF3CqLHBC2SY5W9IrP9ivqVuEqtSNSWLUp6nh9UBA0oBAjtrCF3zAgQxMXM2Pjres//7UsQKAguMexrN+KbBL5OkKc8I2EgoNzOoFLMGEFAwGgHTABAGL+sqZTDVVyv4gP//40fW9EVNzvIGODUGL5AJjGlqGhRgAu+e/3v7pItb9oBvlHvrZVVyinOWZWVVdbRIURcBW8uoAQSYMEBictmbLsY6V5BmThakQSwcBKiU0GBnNhdgIHf0N7/+DF6tavk0B/zmK+9AJLWLVzrP1f/21fV/RXZ3eXpVACMAAPovtGQQgBIWAFjABwEMwAwC2MAeC4TOR1w8wwYQ0PxHE0Sa//tSxBOCTWydGM/wSQF6DWPlrwi4jJQVMMgowECwwBLVe+vHIpdy1uXiCRYN//Bk4QaHMI78Vz/Xfg7HbMjuxtJ39aiSIhYrHG9rnrF0o9UBs1xz2C6tCcIiWEr2BUSYkWaFKBQxpJxhQCCGMkXEfjzbRuGDQmeOiOZfYCpjvDUGG0CMYJQIABA3MBsA0wKQF1qL0leLcmUM0fVwVLFhGuPt//4JoOL4kcihtarFfV/o/zH/2/7+LA1AAKAFhADpIACCQWDB7BaMJcVIxfw1TJb/+1LEDIJMwHscT3BLAWQTI5Xf1QBIINnGZA3HIIz1eJoAfv52I8mfnqbgQ5lYqjRlAwOAgFDAy8K5n2j7wuS5vZDDtK3//MWFKT+FcnJQCEToh/F7ft12/647T/2f2/rnahgdVryxUFjAgBTC8LDKxJThFnTVs/DaW7DGQHu4yO8QiA6VNwNKpQDJhXAxKLAMBA0UEINDbiCpnDY6aqRZJ///////85U7qFjMp+3pq/0+j7ErTrfVdq/rAAAAEYAoABEmaemACgDMFAOMQQ7M1P/7UsQLAkvkmR2u/qgBbhCktc9xAGqOATmNPx0ME8QMQzhljPNBGgDkdFAyokgMQlcDBgyAwWFwMDA4A4ABhcWw+2+r/////6v/OO+zp/11f07d2VsyVqf7e9ak+jWAJbdjEnxYQjuKA4EkUwxwhHijBB1ONEo2YUdD8iBoDXsaKApmUSjoPMUg9AWYUBDkwU7i1IJZ3RyyJv3nT1rGqTk3F+///9dnEU//+ba3C7TsORFOf/f+YlnpdbgAPlsAAAafBAIIaiQgqhBoHiCAQMJx//tSxAuATIyFQ0x3RnGBjqm1zIoe5M07HN1gMMepN/POCjMpcPlCMC9OsqEREBK4eMYaATBRdB9zkJbJ3gXYXQX2g+v92GJsIXQ9KY7rtIWJGWxSbf/8llOTOLc/T////3NqoAASWVwQEzoOEQAB6AkHAWOpghUIGDBOZaRJpI7mTBGW8MKi4x+QhojHfG4fUCZvAmmlUwZRGwLaNiEDKrCGikhaDQgEM75e1OmAF1RaJPcyldMYYc40lZyb8qFEoK5FDzAHsvfjuZfxpbIFUTD/+1LEBwMK7EUiTf+sAXEHo43P6YiAQwkxM2QDUXk47uMElCHzDgjt42XQttPrzBO+zrMmBKMPQVCAoRLVwy9bkJ5LqWVW7wVApEFiQUPVhIBEuIv/o//7///b///9l6CaAEV7qUUmo+v5HkCAcwOBAQKTCo4MWF8yPBjBKgjEw79XwOexRgTDdg2cxb8JAMGYBCzA1QII8083awzQcEgE8WxNZh4JXBRv6f+z+j/s+76lW0o9tPX/X6NqaQAOWbPMppw1MGRpoGHiJlhQaOsnDf/7UsQLAAwsXx5N/8wRixCptbyV7gB6/OYM0EWGLIk350I50kaagxZjnDUGD+EiYFAKgFAdAACiE0uYiG0egv4V7kYq5XJzusbesPr2xAUOPl31f///8tq//r+L//No/UttqAA5ftmm880x0x0x1jsvbGpMRBSjAiBLtOquXHMT4TsJA/7R18rXNSg5DGUv27YOLCAGcQJXWHZO/9Z/F3pFrrd/vfp6NKhBxDBajuQxAdj/5Q3xgJ2/0/T+zd//7e3/9VV+QADJAAAOZO0zpYZU//tSxAaBS+SFPUx0rbFTEKPFn8nKzWmvO04LkrRLwghp6aYMCeZWIKaQIaY/iMYXiQY3lYcTkgbIEGYeBOYLACumIOS1l+bNE+zlOVD1K8jJlBlLsPbCw1nUWpXhgVtYN//4gG+FAqqLmeGeF2pQ16kdgCFqCg5QJKO7chAPwCB3GAPhrJiuCKaYTgFWhcDYAIC+KAHQGvg2NgiQQMPClapsikdNdaSWipf5kbeZFT//+id//o/u8d9K/9AdAABQswAKL/1+t/jv95N1FYQCUYT/+1LECoEKKIUfTPhOgVobo6WfTciZnqGBWBQYKQKphriWG3lIcaVobxhcAimCWAUYDQA6I7P2VQDcO79v///9BN+r/19E90+r/63fo39v/qpKkMQAJNvX71/P1+q7dAvIY5ZiEIDwAAUYHoL5hmC9G6PeAaPQpBhcg0mCEBUYE4CYHAwBSAsfE8Go4Ex79////5YN/////6r+yeep9KE+n+v6/6lJ9yYJxyAADZMAAc/ecrjblv/bxaWieBQCBgOWnrzTuKVoLhUImG5ycwKYcP/7UsQUgE6YcUGua5C5jA7p9B7w/2YUODgbfqrlnzAgS+a6jHMDgLBVmb0mCRZwGGEs1N3gQ0gjDQiIM1CwcB5i0amShoYeAQ6BTB4NBwHZkWUQ0iJcCwRD+fCzDz3yZjwg5KAAtoMPiiT+uS/sCukuatapqWkYco+YBACmrYcJYZdrizDDjDMQDEEMDCcZjgYeDG0WDCACzAz3OHp4zadjMIgIAmYgFpiwLkQhHAaYMAJbVliRS7m2YC11/t0tLwKbhRYM/v9kba1FQdpn+d1k//tSxAaACezTGgP4UoFCq6PoXwpSyZokAUYEgCZhIhxHyui6EElGA2CKYVomhgQgHMpWUpY5cVdIF/////////qIa7VsXoW2vGo23Lav1C2utyVJ4/FdQqwqADAAgBlGq1lJ99XehQGpYZhp/WBF/QCBAYJAfZyKL7GE0BCFwGDDwDBAwIqRytsXpcsSt/t///////8Lt//6k0OuWtPv/7f/kpxv6vToKawgAVIEgM2Tek2RPX3O3N009BL7KNjIAAiAjMBEO41g2hzA7AoDgBT/+1LEFIAK5NMhQviwweQW57W8mtLEJBoDAOk1YfgWJSCVggmH0DjHfnD4fMHBSofF3z//qd///x7u/6Oj2Qqr7t0QkRtx0gAe1yPn//9/PPDDCkpKTDnxB2GGKAYUlJGKSVxt23/S/QTmNpJinwFAAxcTGDyy5hjmSSZrZ26iY5kEAYcBDtvDcvr5/+ZnsmuibIpkigItBOxONLnd9QdQMBgMLJ3Fvdpk7tCG+xfTg4cA+s5/vr1s/V2fyNU3hnZnZQA1/A2VR7EpYnyuTzCrVf/7UsQKAAsod1Hgv00RNaEj6H8Kyqhr1Wq1l/9avVKF6HSXZCZl/X9dl/REDM2QqmjNH02D3gwYQIBAkIqsXGXU4L+y2rZEQNAqGgVAQVDWo7//////3f/Z+oGUEQAMgABjvSron7JbtzXopQdBy963EuwwAgDArmEoAocbRE5h/AUGA4CoYK4QIXANXwtt7Ydrb63///2//+v//30/9R7e7//b+v//SiAThAgABi7fafbZme3t+hUbA6cliSuQCAAYCQDZg2iCG8+XmYW4BRg2//tSxBSACAxpHyP7VgENkaT0LorIZ/fACpIOvEqrIjpb///u9H9dbP/9//1CSRxSsACQhAbRbV231erN/TVygMqg1uSso6CQMM85KuowOCVNYx0BMWCGFNdwrXe20Y9uThxeOdP2/KX//93/dr//ojV3h3iJcAD4ACN31KC1BiUKhh8GxikFBlOvZ2CrpqbEZwFimsUuZhFIqFjIBgNoN43E2jZSeNUm0SOZjI3GnmIeM1R7rcHpsEdOhRi4HEoQMWEIyoZDOR8pKSkpMO/hUlH/+1LEMIBPkJdR7vDp2V+H7fm/bMIMJUAALxsHAjGGN//8H4PxHG540GhBghP7rCGXmpu7u7mIIkzowcCLbA0DMeKzJFU4SZNUaMoxJxETRYY6fOPl4j2cw7uYNtQDBRs1KRONtDwcI72wOfgjYzowkNM6YTgJkyg3MpMjMSwyceMXCpUFssHSVQACnVjIJBvYW5Y/bLEDzmJPGa5MwSqMJARLjM5f6Mw1KbcsaNRYEIeTzdtxr2c+EwQpMcpErd6bqOY6+3Wr/Z/u9f////oZ3f/7UsQkAgkwfSFM9QbBDI3jia6I0Pkb5ACQU8MOWsIXfMQMNzTP+nNNLijC4BMhgqZrKj7+Cb5as90eCE0SZ0I0IYg25dda4WT2o/Vt/oU7t/fTX/qor9aPSgKFxkAkTtSVww1tOQGiTJZjkHjDKkGg4IlYV/Q7PFdifq3+ys14VVau+shycGjBoQbyn+396zP2V/Vv/lPr2/8obSkiIAEspJQ7C5C4BgACgGEgy0sEwzD4+HI+1oFRC1CagUAJWNcl9/fe7zj7E539jzQkPknV//tSxDuCCBx9Hu10poEvD2Qp3RUgtHnniYgNEQ5t6Hn/0q/0dv///f//TQEXSAEmuzlO8CVwjFRkc6BzCMssA6rjjwhZOpcFGrpcWrej72/j9QxWvTu2MO3lONogx7BsSudvASv+z9yN326L0/x4qr/u9aE9Y7qk3O8tS0RgZBYt6ABGYVkJ0AMl2msv9Lctte8kegnpOEjirxV/69nD2n5+Lj0iOEVOTjJL/P+/7Wv/o/mMklaqi3rR1X9SQAwAK290HGLypqkBGbdQnIJpaRn/+1LEUwJJTG8czmUKQR0TY1nAodDcOS+xfdjdjfYMKXVs0xzK0y4UVYqTksRFnivu4l2EfxFli2V6n+Q1HiPr27/HB3/UAt7AKGsmFtAHYQQ6FotBQRkCNRM4Hw+QNueCwSEZkyEhdn6m9YsarFP6xTrFuz+BRTizP//FhX//10xBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7UsRoAQiccRSjbEUA6AXcCMWkwFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV",
	"pop": "data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYyLjMuMTAwAAAAAAAAAAAAAAD/+1DAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAABYAABLFABYWFhYhISEhISwsLCw3Nzc3N0JCQkJNTU1NTVhYWFhkZGRkZG9vb296enp6eoWFhYWQkJCQkJubm5ubpqamprKysrKyvb29vcjIyMjI09PT097e3t7e6enp6fT09PT0/////wAAAABMYXZjNjIuMTEAAAAAAAAAAAAAAAAkA+YAAAAAAAASxZO3pAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tQxAAACkQzVHWEgAF9lWxrNUACAAAU+cty3Lcty3ff+Nxt/HIfiSo9gEZnOZQobgwgCgIBgkYccLvUCYfrB8EAQUCAJg+D4Pg+CAIOEADB/u/pBAEAQ/ggCAYrP/1g////v5R3D4AAHyCCAQEAYDAYD7Na//9L5gPyr7QUkgk8KMw0YgJG5IICIGwJgVIgsNCYUnQ1aQ4Zr8c4okVIr/k0RYixiXf/LqSSS0f/zVSSeZf4SBoSnf9QNCUJA0Jf/hIGhKdBpUWYrz+zYMAAS//7UsQEg8swQSAd/oABehNjQa/VSCoQAGmAAADZgEQCCYEgBlmBKAFxgY4MkYhmZJGXXKkZjNAh6YaAFGm0LqGyKtHEYkGX4oGCYAOWqVms3AWTvZRIO///89//l5b/7v/9lv/+oiG8//kiiZKGBgczAcO3EcQwK8ABHgsQxBULIOZJOOjFPwMEwW4DUA0QzgMhxcCaBAwCQgHgcXCK+RxgQ0qDtK5Mnv//////5i/+/dirFJ/y2kNf2dSd/2X3BV+GzmsbQApbGw0JNhvtJJVh//tSxAaAS7xnM09lLhFtE6hpzL3Oi1rLlBmApHAwA8wEwPDByF1NMwewwpAJw4AZW0wzAlEWBCTMLH2ygrJBWWBBkLiQRicQBhULk9LChhdHoRDygQLvBAEPKP/v//mFxqOiM//U3IAAervbp6eX35Q+j+MPhty4KVUMVJQydKTGIVBQfFQzJNONk5SzEwPJIQjhgZY4rG5+R481eIXBwhv58RNBCAPgORCEmb6Ldq6elFQyXcnO962xiJu+9f99pCpVuAANKW0AAWcaRpUaf6H/+1LEB4BLzJNNrPWQeVuoYwFP0gDnaZ0wWtEmHICjRmPGg1xjDKMIMsys0GlGXejHjQ0mMwQgECi4SRLBaj7BUrLpieyHI6iTA0qqlJy5KYk12lpgesyytr1q5OXSoF6OzbigoMHaH9Sqy4T5oUxSABIMDFNDAuUmw1EICWMA5AAxEAKAKGgcSAUECpgkoGSEfCkSycQTR////+Sq///////3z362t1f2qp1+3Q/mSCgIQ0yrrsd7NJxSKgCQAIAAAfLvqVqtrLdSV2JesIXnMP/7UsQKgAuxQxkpfEtBdJGkKS8KIAmAMDAr0Rw1UYB8BQB+YAsAAJzpVuAoMMgFDN4rEqP/X////8KI///////Sg16s6LTZrV63739kfSmCRUixKusi224qxLikTIOWEAXokEAOAd7KqtXQkwdMCTFmClwMoMHOTo9EgNggDctwwwDAJtGgAwAAInBQDs3xzsMMeR/30nNw3fgpCQvEtOrGvguQXILwFxxZ//hxv/T/8lyOrq/+Q///7mUNS2EACfJgAXvpKTDC9DZd8DAZaBUg//tSxAsADOxzPaxzUBFul2s9ngm2EIKG+ccdxgEDMMBEClpjmEH+gcZAIQOIgFGmuXGmCGdlh4s1TIWSg4GuuROWHQxACMYAiKJ6l8AM4BTcCjB5aXZdolDDAZGxm4QEYY6j/X/9KM7xEIAA7bKABYyv40sRayzltAsCZBpmCq8AKBt0M6h6A61NLm6pEwiDVSsRp1bUApgAhHIimY+GYkECzSAZ/AMBkrl8oowhgTBpW4UWu0vLnatnYUb/6///+FcCAAAgDgf2/X0S6akyKGD/+1LEB4AK7LshCnhSgS4KJKk/dkJA2AEGgY9EYBwCJgdAYmDaDwYfguZxT2MmokI+YZoIBgmAPgIDYMANghMVTZ2aSjltauOVFKltS//Vv//+Df////93/r+3/11Eu8gBRBiCJjZCteqyls9d1oC/BB0AQgBJ0hC0ZgXAdGFiI2bRkYZ96cplAIBhyEJgQAwKA8vmrxk9jXb//R+t3h71f/Vq9P/T//8+AIAIAAADV///Z4yieHARAYCUwGQCDAfA0MBoJEwPyADI68WO55gxAf/7UsQUAAkwWyLm+5BCIhdoNG5p2vxCPiEIhQAMQUZYi0+/KLFe2Jyg0dcHyBNv/8l////T3uDackQAA+gAGe7u7smQAAACCCEPeFSUOxKHgfxcixC1ZgsGmCxacTMZtggGFAgBgw+S5wABDDCDFDDHDjGCjFBi7BgAgXSnelGUCmfLhAtTeXSh/IcjZ+b4GzmOTG2hG8XGiIEwQGgzPHDNFjICgcAhlh6p11v3DbW2duXI+yh/Hcz7///5585YAEckAAC2AAH/8MyioqKioqDU//tSxAkADFifUaRjkpkqouQg3xbIGoAsMzM0HZUthjJoqdEl2UJKRKYq7mJP1bfVhqXqIpkWTNs6wHE+izyAJH5l0NVZowqCjB4MBwCQ2dFgKmq5YGxdlyWuxmzlKpbS6rRqmpgsgzSoBBEZ1/Q2tr6uiv+7bkputZeIRAEmAGOsYewHhhltonnUDGYI4CwoAClcmSCABiYAKISgBhUyp////////////8a3/0//3o1VAYKP67/9f/tomPaXT+rBEAAZgFj9GLgCUYcc6p7pA9n/+1LEEAAIlRUeBvhWQSSQZLDeesCCCAoBgLS4RgJAMgIAsvSNAGXFN/////////p/1/36g/6vf/9YTbjaDgDgQjVbV1t1NQ6/9+nR7jSRlfSYpgWYHIBMYRL5pxCA2mAuAkvx7GUrzR+QVXRLKGNy+32pSW+lAxD3vu//v/+3/6P/rSAABbsAAeAAv/8YxgAAtyt/3Ld9+L0ra3////nnT09uYaIXEMP5PYCLoSlrap1juvMMPVOuuRNILUKEAkGq9QN87GlZE1e+v///w1BLHv/7UsQnAAt4xU+g6fFRcBirdHyzC6Hoe5wFZEYFYyVfq+PhAADbfAAT4AN/9TTTaGmmjoPQWiSYIwPQGgNBz+rUOEYBwEi5oKBWKzl3bM0/z/Rm9EnKcqBmknQw16xSWslYIgdJrRiexNPWrXl48lk9w6YucrsWray9bL4vDslW3bVJSAB2iXv/Dn/zcojFio4DOIxdgCnp5UFAJYgEqebkSyX518xcREd3fRET//0fPcbjcXBCQh1pJskVE67QO/yhxi/jDigxXqDPr////6iK//tSxCkAShiFT6wPVJE8EKp1wOLKNrLHWAOf/44/8pjV/GtGqOrGZicFQIYdFBi8oGT5WYmMxj8KFvo/D1NvCGoetfj+IQsvyE/42ZpaRjcdWF0lbWS1nnfw1BX4LQafLB2lEsSYAAcTIIAIlep3XqR7PlXrF9xAnyY+AC6Rj0xC7qExck6zqsrdLiqtFv9///+PhhDCoRmUtb1I/76fT+n/yH///kiJbdAArpFf+7JkyYAhh/FhExC/j+LkWJXp5WzsqyQUoUsfyWZXE0C2gZL/+1LENwBIeI0hpvkOgTERqPRtHT5MiJRTRTd9+GWPa7bD13sTceXhIDsVjTjQsuv/UTjB2OaMLklsAETbQRTvX3+UooSEUikUhU8FfsA0IBmpJb1MVIVL4u8WeMekk/Y7zHgBMMAlMossBAG11/YzZ1lllS0tm9//cfZ7Tvr+T//p36lI/zn/3EADL6vV36KK4aJQDUMWnElCjBABjFUWz4DdTfMSzD4DAgLy6CdbSwGDcz0NZ19P/83//3vSVPU////8v+j/v9315JUAYgAABv/7UsRNAAo8a0Ok45AxCZcjhQ6eEABq+qrW/bvPD0HaDjQvsAKAgBANQBRzAYNekAYVRdAGAxCAAwYPHIFKEKSx/99kLwf2n+3onT/+f22r7/yAnbPsJa7N05t0U2gzf/v1fQEgBKqppImgIBTBcDDFoXz4HPzh4MwwkigIFJM0eADxxf//////0Sd0lXV1EZtLPqVmsUTuslenOvtkTG2JUXfelM6qAAbjgAC9gAA39yEIAAAAQn6kMMMwvYaw3ADWDiazKiUU1jwPca2w9d7X//tSxGCCybU1GwsAWIEiFyNBHp4Q4foGAIqLoHEBtERc0IBqnefCURiXiQMRADDCAUIZIzNQdl8ta2u9l7oQlCEnOf/8OIoIAklhAF+oAA38pjalqymGZVDT/P93+1asqhpKotEzaadpynKf2W4Q07TlOVGm7mMv9HWxpmVAqoGCECDBMEAMCSB0TR6PKjOBcagKQqPsYcJcri2YlGpdfq46/Gls/aBqOqgrEIEQAAZmWp+pTKu99dPrv/ZLncqOOKLigMQkKEYG6Axl0AFDwB7/+1LEcwALiLs9oWhPkY6T6LQu4bLYodY63Ke37f//9ettWX7M//36lb+n1/yD9DNFWP/3Re54qjpQGuoAM2tl0nrq9fR6up+9f/SU8GN3GBoCEKMNdMF40HgSYrWhyLQDf2//+//9tLpsb7H77N0vVv6f3wQ+r927Z20Z/fUqCFjTUdABbBYrX7sihR1t1VdttnOXfuomwl4EfjBsaI161J7I3OV49uwJ/0f2de5CveaR/2f/R7X/d63cuQIAALmALQJAz9f/9iDKZmg7A8MYxv/7UsRxAMldGRsI+FZBESMjYR6KyFfsYw0FQuLPC/bV23T09PL4xGIw/j+NYaY3Ng8sjFjBBRdjEHcllPbDgIAgCYPgcLh91xP/////f93bR/RVA/4/+xAF+wQZ1zW9NNcyGMUpehjFrWurQh9ANxeFP4FAlBlBl3LuZ0zpyXJcl2XdcFkh6gSgTuv7Xsu67sZjMZpqamBoGg6Vc3bs+z9H89///0kuqrICAAy3dnptattrWnXtvQd2V3dev37k1Sxp2WFCgFMBog/HSTC4AYCY//tSxIcAB5RvJ6bPicFKEqg0VeIarBA8BoSBhV2///7/K5v6W09fr/9f+3//+v//Ufb/5pURkUbAAAGVVr2Stsh7O6k72q2WlZnWhV7fTmq9I3MUARgU2mabsYFBaG4kYU8IbEu3////W/t0XX/7f+yf8///b/unt4N/QihOArP+r2ofXvo+zJXqXRqsvSWkga16KVtoj+YcAh/KamMAECAMED9pcYDDHY////+jsvV66bJb//PSRetXVG//t1221aX4MR/9a8TKAE4ACAAEb///+1LEnQAKVJc3or9WASquY6UOF0D/z/3rcYz/JEieede1BI6QHLjDYrb0QNOSiMQw/j+OW5bluW77/w/T5SuG3LZ2zth673nxUPMDBU81hGuP5LLHiAEEf//6P//ySglAFA2YNgoDq9bf9Nf/wl2Mz2MUG//qq3+woKAsbMzMzf7MzMkKiqoKxGWx5hyQwFDGGJjXA8JRX0rhl/Ydpcg6VBV12c//pq6emappBaBUDKAmVZW1XY5LxIV4mcoocKKJhWEJiEYfEi7rwo//+9yZMP/7UsSsAEkVcx0ocFoBKy6jBS4LQC+IRAbwZUTqZFvw1rZEv+o8rgqHRLUeTq+DR6v/eCQKjQSyYbhlwzxqJxpRZZTs5RZRZZTtZZQYqI4qLNf6hbWKigtFhYVFYqKC3FfxUVFqhYXFaxUWb//7KxUUFosLCrMUbUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tSxMAACizHJOaHa8EwmSh0ceqiVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+1LEzwNIdL8WRIYtwRQJVsDDDLhVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==",
	"warning": "data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYyLjMuMTAwAAAAAAAAAAAAAAD/+1DAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAAgAAAdXADg4ODg4ODg4ODg4OFVVVVVVVVVVVVVVVXFxcXFxcXFxcXFxcXGOjo6Ojo6Ojo6Ojo6qqqqqqqqqqqqqqqqqx8fHx8fHx8fHx8fH4+Pj4+Pj4+Pj4+Pj4////////////////wAAAABMYXZjNjIuMTEAAAAAAAAAAAAAAAAkBecAAAAAAAAHV8T6KagAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tQxAAACJADcZQRgAGqIDG3MNACLiIAAAmAANNjD4Pg+D5c+IAQOMLg+H5/6gxP+IKgTB8Hwf6gQBMHwfB94Pn/4IAg5YOAgCH/y4fy/8QAmD6wfD7vxOH/99ZZJZEk24kkUSCQQDCBFKdsXvGQJawFIpvBwVsXAIfaYwygoh4iBDuIQSExHiFmcEIQlFRSWYz9Cfp5HnFrLk4fUSMyLUTijhQfZZ/XUeqSulJimr0+vRf2rb7V//O2IQeZ2fnmkXhFK7/XbkAwVNNgF4Giqf/7UsQGAAvw+Wn89oABeZjsvPaqmnBi2iYJdTgoqG7NVLFDzFLxssxWSIRQlhgiRHqUSSHcA5htq5iMV/Uoah1SfqcTo29ZiPRKp0kycHo1S1oomV/mL/qKSP/93/mT8z0/wV6OU0r5ZnhSVQMUMMSTcEruuIasuhqVs2wG14XVdD/tVLRovoEPiOb9sR0h0CFKPmRLCMhTllfH4bvmQhxLkHrQlwIqhurHgIkrdHIy3upD+cRDa2v1YK6h3rdF3ZWzYj7ifCijyelp09fjj/+2//tSxAUAC5zpY5T2gDF3LfK3FlACUOw6cHlt4h5f0+F9o3HiXKjMANBTJBJM1Lg+ACYCN6bpqFwdV+oiDcn8aRRNPWZBzn6lGQNoybvHqv9m/SE6MWWhqPo+tEuosApl9p53IksNfyQ21tj0lSCQiFQiEIZEXvN1LjeS1X5NNzNEYFCAcDgfUsSyBk/kclq/gIBFKH07/gcOgdFOrxp/94gKIHBRO0v/F3IHw+ed/7//hxrXZCC+3///9CMICihwgDeH2biteaZFMTEiUFYWLJn/+1LEBYAL3M133YaAEWml7fz4CdqC22Js5lLouThVhnHUSiUKaAKZLH1oqRC8he00nMVmJKm+g2ZFNXSSLxmggz6ReW/WtH+o2RfrRZ2+i3UkXmMkyC0ZYGsqCpZaFhrmPwVO93/gqCyzVJDEQACSCVKeODYOkdCVcROiZHhEMF4xk8hvEuFcvuvcyIERA07TEnTUDJtKVT7rYGLTylYp/0+pS2d96IatppVTmMZVb98qTIm+ZH1Stf9QzYirho9+swbVrP19xCEQCUU9y0Zrxf/7UsQGgAvArV/nnHRBd5lptNwhcnh/RyepIOEQNkY1QTN6SUpAFEm1//NRmSQ5590OVCgCgHk/6zZrMKAgIIYvkqsv7Fmxt9ahRMFyQaXBU6oGm+WPYaETElgalnxLrAXUDX/aHUBkoQAAQCpAj9IB9JUPwptutAM0xOWvCYIq/tY6ldLNXmihwV/9ob31b9yPrAXuf/zTAqBMd7RzQsJT+Ivhinv69ZWKm/UWVnRviuZJ6RI/cJQ6cNSbpbXI+WpQtVYlB0GTAAwUZuAn//X///tSxAaAC+TLQew9FMF1FyUg3bU4XlG1lNn+pJXibqsBRvsgRA2qXLcYzwpaRgQTYfY6TvXlOf0ao7gFefX+LWspSa7zX2fRmJyEGpCrWtuBoQj4b2ZoL/hmZravX8VYWfJKee5ZtIDGAXQBbfqmAixzDQVnqzFnJMiAXiUOECeUmCSL9P6hvyzALGiwJmvAiwrGpFrPW44ysAEyv7FPgguotADIll+iofwbYkHWpKlQCuIX6KJNf9810uEXt0///////RUBjAAGbAAAedtXx93/+1LEBgAKdLkrR+UPSVQRpbScGSlaT9MbUORWm8E+vr5MnU+h4hzBpmG7yyzFRAWMSjdjn606YNHDEbF/Dv7t0C+Xds/vDihAAVNrr9RUIwWkJfv6Wn/zJAqqmuhNtwAABKWAARGgqUHwyIhsdKLugNoCukqY5I5CiCZjqti0tlWeFDTpyooyC0eRkkWE1c0+TXFBRrXk/sl22ZjZOXhWYJlRR0VQTDSyoqk11qUX7vrigAAAQG56njSEiEI0NDZAjMHyUiOw5VctOiqPQ0jSPP/7UsQPg8jYburksG6AAAA0gAAABBmeCxDo9QyZQwUECBo6WUECEj1Cwr/FeoX62//+LCusUb///iotqF5MQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq"
};
// src/lib/uiSounds.ts
var UI_SOUNDS_ENABLED_KEY = "callanalyzer.ui_sounds.v1";
var DEFAULT_GAIN_BY_KIND = {
	tap: .22,
	tick: .2,
	toggle: .26,
	switchOn: .26,
	switchOff: .24,
	success: .28,
	chime: .28,
	pop: .3,
	warning: .24
};
var sharedCtx = null;
var decodedCache = /* @__PURE__ */ new Map();
var inflightDecode = /* @__PURE__ */ new Map();
var lastPlayedAtMs = {};
function isUiSoundsEnabled() {
	try {
		return localStorage.getItem(UI_SOUNDS_ENABLED_KEY) === "1";
	} catch {
		return false;
	}
}
function setUiSoundsEnabledStorage(enabled) {
	try {
		localStorage.setItem(UI_SOUNDS_ENABLED_KEY, enabled ? "1" : "0");
	} catch {}
}
function decodeBase64DataUriToArrayBuffer(dataUri) {
	const base64 = dataUri.split(",")[1] ?? "";
	const binary = atob(base64);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
	return bytes.buffer;
}
function getOrCreateAudioContext() {
	if (typeof window === "undefined") return null;
	const AudioCtx = window.AudioContext || window.webkitAudioContext;
	if (!AudioCtx) return null;
	if (!sharedCtx || sharedCtx.state === "closed") sharedCtx = new AudioCtx();
	return sharedCtx;
}
async function getDecodedUiSoundBuffer(kind) {
	const existing = decodedCache.get(kind);
	if (existing) return existing;
	const pending = inflightDecode.get(kind);
	if (pending) return pending;
	const ctx = getOrCreateAudioContext();
	if (!ctx) return null;
	const job = (async () => {
		try {
			const dataUri = SOUND_CN_DATA_URIS[kind];
			const raw = decodeBase64DataUriToArrayBuffer(dataUri);
			const buffer = await ctx.decodeAudioData(raw.slice(0));
			decodedCache.set(kind, buffer);
			return buffer;
		} catch {
			return null;
		} finally {
			inflightDecode.delete(kind);
		}
	})();
	inflightDecode.set(kind, job);
	return job;
}
function playUiSound(kind = "tap", volumeScale = 1) {
	if (typeof window === "undefined" || !isUiSoundsEnabled()) return;
	const now = typeof performance !== "undefined" ? performance.now() : Date.now();
	const prev = lastPlayedAtMs[kind] ?? 0;
	const minGapMs = kind === "tap" || kind === "tick" ? 36 : 70;
	if (now - prev < minGapMs) return;
	lastPlayedAtMs[kind] = now;
	const ctx = getOrCreateAudioContext();
	if (!ctx) return;
	const triggerBuffer = (buf) => {
		try {
			const src = ctx.createBufferSource();
			src.buffer = buf;
			const gain = ctx.createGain();
			const base = DEFAULT_GAIN_BY_KIND[kind] ?? .24;
			gain.gain.value = Math.max(.02, Math.min(.85, base * volumeScale));
			src.connect(gain);
			gain.connect(ctx.destination);
			src.start(0);
		} catch {}
	};
	if (ctx.state === "suspended") ctx.resume().catch(() => void 0);
	const cached = decodedCache.get(kind);
	if (cached) {
		triggerBuffer(cached);
		return;
	}
	getDecodedUiSoundBuffer(kind).then((buf) => {
		if (buf && isUiSoundsEnabled()) triggerBuffer(buf);
	});
}
async function decodeSoundCnToOfflineBuffer(ctx, kind) {
	try {
		const raw = decodeBase64DataUriToArrayBuffer(SOUND_CN_DATA_URIS[kind]);
		const buf = await ctx.decodeAudioData(raw.slice(0));
		return buf && buf.length > 0 ? buf : null;
	} catch {
		return null;
	}
}
// src/lib/haptics.ts
var HAPTICS_ENABLED_KEY = "callanalyzer.haptics.v1";
var PATTERNS = {
	tap: 14,
	success: [
		18,
		35,
		22
	],
	warning: [
		24,
		30,
		18
	]
};
function isHapticsEnabled() {
	try {
		return localStorage.getItem(HAPTICS_ENABLED_KEY) !== "0";
	} catch {
		return true;
	}
}
function setHapticsEnabledStorage(enabled) {
	try {
		localStorage.setItem(HAPTICS_ENABLED_KEY, enabled ? "1" : "0");
	} catch {}
}
function triggerHaptic(kind = "tap") {
	playUiSound(kind);
	if (!isHapticsEnabled()) return;
	try {
		if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") navigator.vibrate(PATTERNS[kind]);
	} catch {}
}
var firebase_applet_config_default = {
	projectId: "youthful-limiter-kjk7s",
	appId: "1:144291874445:web:4971a54b4d527012e9c4c4",
	apiKey: "AIzaSyBi9e2eegBaUvPj2YbdPm4BlmeHAoZ3RWo",
	authDomain: "youthful-limiter-kjk7s.firebaseapp.com",
	firestoreDatabaseId: "ai-studio-callanalyzereth-8a53901f-21ac-4a27-a39b-67c161032787",
	storageBucket: "youthful-limiter-kjk7s.firebasestorage.app",
	messagingSenderId: "144291874445",
	measurementId: "",
	oAuthClientId: "144291874445-mchm1assmkgc81f9lvg5onhrajkn31mp.apps.googleusercontent.com",
	recaptchaSiteKey: ""
};
// src/lib/capacitor.ts
function getCapacitor() {
	if (typeof window === "undefined") return null;
	const cap = window.Capacitor;
	return cap && typeof cap === "object" ? cap : null;
}
/**
* Detects whether the app is running inside a native Android/iOS Capacitor shell
* or an embedded Android WebView wrapper where browser OAuth popups fail.
*/
function isNativeCapacitor() {
	const cap = getCapacitor();
	if (cap) {
		if (typeof cap.isNativePlatform === "function") try {
			if (cap.isNativePlatform()) return true;
		} catch {}
		if (typeof cap.getPlatform === "function") try {
			const p = cap.getPlatform();
			if (p === "android" || p === "ios") return true;
		} catch {}
	}
	if (typeof window !== "undefined") {
		const proto = window.location.protocol;
		if (proto === "capacitor:" || proto === "ionic:" || proto === "file:") return true;
		const ua = navigator.userAgent || "";
		if (/;\s*wv\)/i.test(ua) && /Android/i.test(ua)) return true;
	}
	return false;
}
function hasNativeGoogleAuth() {
	const cap = getCapacitor();
	if (!cap) return false;
	if (typeof cap.isPluginAvailable === "function") try {
		if (cap.isPluginAvailable("FirebaseAuthentication")) return typeof cap.Plugins?.FirebaseAuthentication?.signInWithGoogle === "function";
	} catch {}
	return typeof cap.Plugins?.FirebaseAuthentication?.signInWithGoogle === "function";
}
async function runNativeGoogleSignIn() {
	const plugin = getCapacitor()?.Plugins?.FirebaseAuthentication;
	if (!plugin || typeof plugin.signInWithGoogle !== "function") throw new Error("NATIVE_GOOGLE_AUTH_UNAVAILABLE");
	const result = await plugin.signInWithGoogle({
		useCredentialManager: false,
		serverClientId: firebase_applet_config_default.oAuthClientId
	});
	return {
		idToken: result?.credential?.idToken ?? null,
		accessToken: result?.credential?.accessToken ?? null
	};
}
async function runNativeSilentGoogleSignIn() {
	const plugin = getCapacitor()?.Plugins?.FirebaseAuthentication;
	if (plugin && typeof plugin.signInSilentGoogle === "function") {
		const result = await plugin.signInSilentGoogle({ serverClientId: firebase_applet_config_default.oAuthClientId });
		return {
			idToken: result?.credential?.idToken ?? null,
			accessToken: result?.credential?.accessToken ?? null
		};
	}
	return runNativeGoogleSignIn();
}
async function runNativeSignOut() {
	if (!isNativeCapacitor()) return;
	const plugin = getCapacitor()?.Plugins?.FirebaseAuthentication;
	if (plugin && typeof plugin.signOut === "function") try {
		await plugin.signOut();
	} catch {}
}
function hasNativeBiometricPlugin() {
	const cap = getCapacitor();
	if (!cap) return false;
	if (typeof cap.isPluginAvailable === "function") try {
		if (cap.isPluginAvailable("BiometricAuth")) return typeof cap.Plugins?.BiometricAuth?.getStatus === "function";
	} catch {}
	return typeof cap.Plugins?.BiometricAuth?.getStatus === "function";
}
async function getNativeBiometricStatus(uid) {
	const plugin = getCapacitor()?.Plugins?.BiometricAuth;
	if (!plugin || typeof plugin.getStatus !== "function") return null;
	try {
		const res = await plugin.getStatus(uid ? { uid } : {});
		return {
			available: Boolean(res?.available),
			reason: String(res?.reason || "unavailable"),
			unlockEnabled: Boolean(res?.unlockEnabled),
			hasSavedLogin: Boolean(res?.hasSavedLogin),
			savedUid: typeof res?.savedUid === "string" && res.savedUid ? res.savedUid : null,
			savedEmail: typeof res?.savedEmail === "string" && res.savedEmail ? res.savedEmail : null,
			savedProvider: res?.savedProvider === "google" || res?.savedProvider === "password" ? res.savedProvider : null,
			savedDisplayName: typeof res?.savedDisplayName === "string" && res.savedDisplayName ? res.savedDisplayName : null
		};
	} catch {
		return null;
	}
}
async function authenticateNativeBiometric(opts) {
	const plugin = getCapacitor()?.Plugins?.BiometricAuth;
	if (!plugin || typeof plugin.authenticate !== "function") return {
		authenticated: false,
		cancelled: false,
		error: "Biometric prompt unavailable."
	};
	const res = await plugin.authenticate(opts);
	return {
		authenticated: Boolean(res?.authenticated),
		cancelled: Boolean(res?.cancelled),
		error: typeof res?.error === "string" ? res.error : void 0
	};
}
async function setNativeBiometricUnlockEnabled(uid, enabled) {
	const plugin = getCapacitor()?.Plugins?.BiometricAuth;
	if (!plugin || typeof plugin.setBiometricUnlockEnabled !== "function") throw new Error("NATIVE_BIOMETRIC_UNAVAILABLE");
	const res = await plugin.setBiometricUnlockEnabled({
		uid,
		enabled
	});
	return {
		enabled: Boolean(res?.enabled),
		cancelled: Boolean(res?.cancelled)
	};
}
async function saveNativeBiometricLogin(opts) {
	const plugin = getCapacitor()?.Plugins?.BiometricAuth;
	if (!plugin || typeof plugin.saveLoginCredential !== "function") throw new Error("NATIVE_BIOMETRIC_UNAVAILABLE");
	const res = await plugin.saveLoginCredential(opts);
	return {
		saved: Boolean(res?.saved),
		cancelled: Boolean(res?.cancelled)
	};
}
async function unlockNativeBiometricLogin() {
	const plugin = getCapacitor()?.Plugins?.BiometricAuth;
	if (!plugin || typeof plugin.signInWithBiometric !== "function") throw new Error("NATIVE_BIOMETRIC_UNAVAILABLE");
	const res = await plugin.signInWithBiometric();
	return {
		authenticated: Boolean(res?.authenticated),
		cancelled: Boolean(res?.cancelled),
		uid: typeof res?.uid === "string" ? res.uid : void 0,
		email: typeof res?.email === "string" ? res.email : void 0,
		provider: res?.provider === "google" || res?.provider === "password" ? res.provider : void 0,
		displayName: typeof res?.displayName === "string" ? res.displayName : void 0,
		password: typeof res?.password === "string" ? res.password : void 0
	};
}
async function clearNativeBiometricLogin() {
	const plugin = getCapacitor()?.Plugins?.BiometricAuth;
	if (!plugin || typeof plugin.clearSavedLoginCredential !== "function") return;
	try {
		await plugin.clearSavedLoginCredential();
	} catch {}
}
/**
* Syncs native Android/iOS top status bar and bottom navigation bar colors &
* icon contrast using Capacitor SystemBars + our NativeThemeBars plugin.
*/
async function syncNativeStatusBar(isDark, backgroundColor) {
	if (!isNativeCapacitor()) return;
	const plugins = getCapacitor()?.Plugins;
	if (!plugins) return;
	try {
		const nativeThemeBars = plugins.NativeThemeBars;
		if (nativeThemeBars && typeof nativeThemeBars.setBars === "function") {
			await nativeThemeBars.setBars({
				color: backgroundColor,
				isDark
			}).catch(() => {});
			return;
		}
		const systemBars = plugins.SystemBars;
		if (systemBars && typeof systemBars.setStyle === "function") await systemBars.setStyle({ style: isDark ? "DARK" : "LIGHT" }).catch(() => {});
		const statusBar = plugins.StatusBar;
		if (statusBar) {
			if (typeof statusBar.setOverlaysWebView === "function") await statusBar.setOverlaysWebView({ overlay: false }).catch(() => {});
			if (typeof statusBar.setStyle === "function") await statusBar.setStyle({ style: isDark ? "DARK" : "LIGHT" }).catch(() => {});
			if (typeof statusBar.setBackgroundColor === "function") await statusBar.setBackgroundColor({ color: backgroundColor }).catch(() => {});
		}
	} catch {}
}
async function subscribeNativeAppLifecycle(handlers) {
	if (typeof window === "undefined") return () => {};
	const handles = [];
	const onVisibilityChange = () => {
		if (document.visibilityState === "visible") handlers.onResume?.();
		else if (document.visibilityState === "hidden") handlers.onPause?.();
	};
	document.addEventListener("visibilitychange", onVisibilityChange);
	const appPlugin = getCapacitor()?.Plugins?.App;
	if (appPlugin && typeof appPlugin.addListener === "function") try {
		const h = await appPlugin.addListener("appStateChange", ({ isActive }) => {
			if (isActive) handlers.onResume?.();
			else handlers.onPause?.();
		});
		if (h) handles.push(h);
	} catch {}
	return () => {
		document.removeEventListener("visibilitychange", onVisibilityChange);
		handles.forEach((h) => {
			try {
				h.remove?.();
			} catch {}
		});
	};
}
async function subscribeNativeAppResume(onResume) {
	return subscribeNativeAppLifecycle({ onResume });
}
function hasNativeCallLogSyncPlugin() {
	const cap = getCapacitor();
	if (!cap) return false;
	return typeof cap.Plugins?.CallLogSync?.syncCallLog === "function";
}
function hasNativeCallLogPlugin() {
	const cap = getCapacitor();
	if (!cap) return false;
	return typeof cap.Plugins?.CallLogSync?.syncCallLog === "function" || typeof cap.Plugins?.CallLog?.getRecentCalls === "function";
}
function normaliseNativeDirection(raw) {
	const lower = (raw || "").toLowerCase();
	if (lower === "incoming") return "incoming";
	if (lower === "outgoing") return "outgoing";
	if (lower === "rejected") return "rejected";
	if (lower === "blocked") return "blocked";
	if (lower === "voicemail") return "voicemail";
	return "missed";
}
function normaliseNativeSim(raw) {
	if (raw === "SIM 1" || raw === "SIM 2") return raw;
	return null;
}
function mapNativeCallEntries(rawList) {
	return rawList.filter((item) => item && typeof item.number === "string" && item.number.trim().length > 0).map((item) => {
		const rawDir = (item.direction || "").toLowerCase();
		return {
			id: item.id ? String(item.id) : `android_${item.timestamp ?? Date.now()}_${item.number}`,
			number: String(item.number).trim(),
			name: typeof item.name === "string" && item.name.trim() ? item.name.trim() : null,
			direction: normaliseNativeDirection(rawDir),
			sim: normaliseNativeSim(item.sim),
			timestamp: Number(item.timestamp) || Date.now(),
			duration: Math.max(0, Math.round(Number(item.duration) || 0)),
			note: null,
			tag: null
		};
	});
}
async function getDeviceCallLogStats() {
	const plugin = getCapacitor()?.Plugins?.CallLogSync;
	if (!plugin || typeof plugin.getDeviceCallLogStats !== "function") return null;
	try {
		const res = await plugin.getDeviceCallLogStats();
		return {
			totalRows: Math.max(0, Number(res?.totalRows) || 0),
			withNumberCount: Math.max(0, Number(res?.withNumberCount) || 0),
			hiddenCount: Math.max(0, Number(res?.hiddenCount) || 0),
			maxCallId: Math.max(0, Number(res?.maxCallId) || 0),
			lastWebSyncedId: Math.max(0, Number(res?.lastWebSyncedId) || 0)
		};
	} catch {
		return null;
	}
}
async function getNativeActiveSims() {
	const plugin = getCapacitor()?.Plugins?.CallLogSync;
	if (!plugin || typeof plugin.getActiveSims !== "function") return [];
	try {
		const res = await plugin.getActiveSims();
		return (Array.isArray(res?.sims) ? res.sims : []).filter((item) => item?.slot === "SIM 1" || item?.slot === "SIM 2").map((item) => ({
			slot: item.slot,
			carrierName: String(item.carrierName || "").trim(),
			displayName: String(item.displayName || "").trim(),
			subscriptionId: Number(item.subscriptionId) || 0
		}));
	} catch {
		return [];
	}
}
async function syncNativeCallLogIncremental(opts) {
	const plugin = getCapacitor()?.Plugins?.CallLogSync;
	if (!plugin || typeof plugin.syncCallLog !== "function") return {
		calls: [],
		returnedCallIds: [],
		lastWebSyncedId: 0,
		maxCallId: 0,
		reachedPageCap: false
	};
	let pageSize = Math.max(100, Math.min(2e3, Math.round(opts?.pageSize ?? 500)));
	const maxPages = Math.max(50, Math.min(1e4, Math.round(opts?.maxPages ?? 5e3)));
	const allCalls = [];
	const seenIds = /* @__PURE__ */ new Set();
	const returnedIdSet = /* @__PURE__ */ new Set();
	let firstLastWebSyncedId = 0;
	let highestCallId = 0;
	let cursorBeforeId;
	let reachedPageCap = false;
	for (let page = 0; page < maxPages; page += 1) {
		let res = null;
		let lastPageError = null;
		for (let attempt = 0; attempt < 3; attempt += 1) try {
			res = await plugin.syncCallLog({
				...typeof opts?.sinceId === "number" ? { sinceId: opts.sinceId } : {},
				...typeof opts?.fullResync === "boolean" ? { fullResync: opts.fullResync } : {},
				...typeof opts?.includeHiddenNumbers === "boolean" ? { includeHiddenNumbers: opts.includeHiddenNumbers } : {},
				...typeof cursorBeforeId === "number" ? { beforeId: cursorBeforeId } : {},
				limit: pageSize
			});
			lastPageError = null;
			break;
		} catch (err) {
			lastPageError = err;
			if (pageSize > 200) pageSize = Math.max(200, Math.floor(pageSize / 2));
			else break;
		}
		if (lastPageError || !res) {
			if (allCalls.length > 0) {
				reachedPageCap = true;
				break;
			}
			throw lastPageError instanceof Error ? lastPageError : new Error(String(lastPageError || "Native call-log sync failed."));
		}
		const rawList = Array.isArray(res?.calls) ? res.calls : [];
		if (page === 0) {
			firstLastWebSyncedId = Number(res?.lastWebSyncedId) || 0;
			highestCallId = Number(res?.maxCallId) || 0;
		} else highestCallId = Math.max(highestCallId, Number(res?.maxCallId) || 0);
		if (Array.isArray(res?.returnedCallIds)) for (let i = 0; i < res.returnedCallIds.length; i += 1) {
			const clean = String(res.returnedCallIds[i]).trim();
			if (clean) returnedIdSet.add(clean);
		}
		if (rawList.length > 0) {
			const mapped = mapNativeCallEntries(rawList);
			for (let i = 0; i < mapped.length; i += 1) {
				const entry = mapped[i];
				if (!seenIds.has(entry.id)) {
					seenIds.add(entry.id);
					allCalls.push(entry);
				}
			}
			opts?.onProgress?.(allCalls.length, page + 1);
		}
		const hasMore = Boolean(res?.hasMore);
		const minCallId = Number(res?.minCallId) || 0;
		if (!hasMore || minCallId <= 0) break;
		if (typeof cursorBeforeId === "number" && minCallId >= cursorBeforeId) break;
		if (page === maxPages - 1) reachedPageCap = true;
		cursorBeforeId = minCallId;
	}
	return {
		calls: allCalls,
		returnedCallIds: Array.from(returnedIdSet),
		lastWebSyncedId: firstLastWebSyncedId,
		maxCallId: highestCallId,
		reachedPageCap
	};
}
async function acknowledgeNativeSyncedCalls(maxCallId, reset = false) {
	const plugin = getCapacitor()?.Plugins?.CallLogSync;
	if (!plugin || typeof plugin.acknowledgeSyncedCalls !== "function") return;
	try {
		await plugin.acknowledgeSyncedCalls({
			maxCallId,
			reset
		});
	} catch {}
}
async function getCallLogSyncPermissionStatus() {
	const plugin = getCapacitor()?.Plugins?.CallLogSync;
	if (!plugin || typeof plugin.getPermissionStatus !== "function") return null;
	try {
		const res = await plugin.getPermissionStatus();
		const toState = (v) => v === "granted" ? "granted" : v === "denied" ? "denied" : "prompt";
		return {
			callLog: toState(res?.callLog),
			phoneState: toState(res?.phoneState),
			notifications: toState(res?.notifications),
			exactAlarm: res?.exactAlarm === "granted" ? "granted" : "denied",
			batteryOptimizationIgnored: Boolean(res?.batteryOptimizationIgnored),
			allCoreGranted: Boolean(res?.allCoreGranted)
		};
	} catch {
		return null;
	}
}
async function requestCallLogSyncPermissions() {
	const plugin = getCapacitor()?.Plugins?.CallLogSync;
	if (!plugin || typeof plugin.requestPermissions !== "function") return null;
	try {
		const res = await plugin.requestPermissions();
		const toState = (v) => v === "granted" ? "granted" : v === "denied" ? "denied" : "prompt";
		return {
			callLog: toState(res?.callLog),
			phoneState: toState(res?.phoneState),
			notifications: toState(res?.notifications),
			exactAlarm: res?.exactAlarm === "granted" ? "granted" : "denied",
			batteryOptimizationIgnored: Boolean(res?.batteryOptimizationIgnored),
			allCoreGranted: Boolean(res?.allCoreGranted)
		};
	} catch {
		return null;
	}
}
async function openExactAlarmSettings() {
	const plugins = getCapacitor()?.Plugins;
	const callLogSync = plugins?.CallLogSync;
	if (callLogSync && typeof callLogSync.openExactAlarmSettings === "function") try {
		if ((await callLogSync.openExactAlarmSettings())?.opened) return true;
	} catch {}
	const appNotifs = plugins?.AppNotifications;
	if (appNotifs && typeof appNotifs.openExactAlarmSettings === "function") try {
		const res = await appNotifs.openExactAlarmSettings();
		return Boolean(res?.opened);
	} catch {
		return false;
	}
	return false;
}
async function openBatteryOptimizationSettings() {
	const plugins = getCapacitor()?.Plugins;
	const callLogSync = plugins?.CallLogSync;
	if (callLogSync && typeof callLogSync.openBatteryOptimizationSettings === "function") try {
		if ((await callLogSync.openBatteryOptimizationSettings())?.opened) return true;
	} catch {}
	const appNotifs = plugins?.AppNotifications;
	if (appNotifs && typeof appNotifs.openBatteryOptimizationSettings === "function") try {
		const res = await appNotifs.openBatteryOptimizationSettings();
		return Boolean(res?.opened);
	} catch {
		return false;
	}
	return false;
}
async function openAutostartSettings() {
	const plugin = getCapacitor()?.Plugins?.CallLogSync;
	if (!plugin || typeof plugin.openAutostartSettings !== "function") return false;
	try {
		const res = await plugin.openAutostartSettings();
		return Boolean(res?.opened);
	} catch {
		return false;
	}
}
async function getNativeDeviceBrandInfo() {
	const plugin = getCapacitor()?.Plugins?.CallLogSync;
	if (!plugin || typeof plugin.getDeviceBrandInfo !== "function") return null;
	try {
		const res = await plugin.getDeviceBrandInfo();
		return {
			manufacturer: String(res?.manufacturer || ""),
			brand: String(res?.brand || ""),
			model: String(res?.model || ""),
			oemFamily: String(res?.oemFamily || "Android"),
			isAggressiveOem: Boolean(res?.isAggressiveOem),
			batteryOptimizationIgnored: Boolean(res?.batteryOptimizationIgnored)
		};
	} catch {
		return null;
	}
}
async function getInstalledMessagingApps() {
	if (!isNativeCapacitor()) return {
		whatsapp: true,
		telegram: true,
		instagram: true
	};
	const plugin = getCapacitor()?.Plugins?.CallLogSync;
	if (!plugin || typeof plugin.getInstalledMessagingApps !== "function") return {
		whatsapp: true,
		telegram: true,
		instagram: true
	};
	try {
		const res = await plugin.getInstalledMessagingApps();
		return {
			whatsapp: Boolean(res?.whatsapp),
			telegram: Boolean(res?.telegram),
			instagram: Boolean(res?.instagram)
		};
	} catch {
		return {
			whatsapp: true,
			telegram: true,
			instagram: true
		};
	}
}
async function updateNativeMissedCallSettings(opts) {
	const plugin = getCapacitor()?.Plugins?.CallLogSync;
	if (!plugin || typeof plugin.updateMissedCallSettings !== "function") return;
	try {
		await plugin.updateMissedCallSettings(opts);
	} catch {}
}
async function markNativeMissedCallReturned(number) {
	const plugin = getCapacitor()?.Plugins?.CallLogSync;
	if (!plugin || typeof plugin.markMissedCallReturned !== "function") return;
	try {
		await plugin.markMissedCallReturned({ number });
	} catch {}
}
async function fetchNativeRecentCalls(sinceMs = 0) {
	if (hasNativeCallLogSyncPlugin()) return (await syncNativeCallLogIncremental({ fullResync: sinceMs <= 0 })).calls;
	const plugin = getCapacitor()?.Plugins?.CallLog;
	if (!plugin || typeof plugin.getRecentCalls !== "function") return [];
	const res = await plugin.getRecentCalls({ since: sinceMs });
	return mapNativeCallEntries(Array.isArray(res?.calls) ? res.calls : []);
}
async function subscribeNativeCallLog(onChanged) {
	const cap = getCapacitor();
	const callLogSync = cap?.Plugins?.CallLogSync;
	const callLog = cap?.Plugins?.CallLog;
	const activePlugin = callLogSync || callLog;
	if (!activePlugin) return () => {};
	const handles = [];
	try {
		if (typeof activePlugin.startListening === "function") await activePlugin.startListening().catch(() => {});
		if (typeof activePlugin.addListener === "function") {
			const h = await activePlugin.addListener("callLogChanged", onChanged);
			if (h) handles.push(h);
		}
		const appPlugin = cap?.Plugins?.App;
		if (appPlugin && typeof appPlugin.addListener === "function") {
			const h = await appPlugin.addListener("appStateChange", ({ isActive }) => {
				if (isActive) onChanged();
			});
			if (h) handles.push(h);
		}
	} catch {}
	return () => {
		handles.forEach((h) => {
			try {
				h.remove?.();
			} catch {}
		});
		try {
			activePlugin.stopListening?.();
		} catch {}
	};
}
function hasNativeNotificationsPlugin() {
	const plugin = getCapacitor()?.Plugins?.AppNotifications;
	return Boolean(plugin && (typeof plugin.getPermissionStatus === "function" || typeof plugin.showNotification === "function"));
}
function normalisePermState(raw) {
	if (raw === "granted") return "granted";
	if (raw === "denied") return "denied";
	return "prompt";
}
async function getNativeNotificationPermission() {
	const plugin = getCapacitor()?.Plugins?.AppNotifications;
	if (!plugin || typeof plugin.getPermissionStatus !== "function") return "unsupported";
	try {
		return normalisePermState((await plugin.getPermissionStatus())?.state);
	} catch {
		return "unsupported";
	}
}
async function requestNativeNotificationPermission() {
	const plugin = getCapacitor()?.Plugins?.AppNotifications;
	if (!plugin || typeof plugin.requestPermission !== "function") return "unsupported";
	try {
		return normalisePermState((await plugin.requestPermission())?.state);
	} catch {
		return "denied";
	}
}
function hashNotificationId(key) {
	let hash = 0;
	for (let i = 0; i < key.length; i += 1) hash = hash * 31 + key.charCodeAt(i) | 0;
	return Math.abs(hash % 99999e3) + 100;
}
async function showNativeNotification(idKey, title, body, meta) {
	const plugin = getCapacitor()?.Plugins?.AppNotifications;
	if (!plugin || typeof plugin.showNotification !== "function") return false;
	try {
		await plugin.showNotification({
			id: hashNotificationId(idKey),
			idKey,
			title,
			body,
			category: meta?.category ?? "other",
			number: meta?.number ?? null,
			contactKey: meta?.contactKey ?? null,
			eventId: meta?.eventId ?? null,
			muteKey: meta?.muteKey ?? null,
			wishText: meta?.wishText ?? null,
			occasionType: meta?.occasionType ?? null,
			occasionKey: meta?.occasionKey ?? null
		});
		return true;
	} catch {
		return false;
	}
}
async function scheduleNativeNotificationDetailed(idKey, title, body, triggerAtMs, meta) {
	const plugin = getCapacitor()?.Plugins?.AppNotifications;
	if (!plugin || typeof plugin.scheduleNotification !== "function") return {
		scheduled: false,
		mode: "unavailable"
	};
	try {
		const res = await plugin.scheduleNotification({
			id: hashNotificationId(idKey),
			idKey,
			title,
			body,
			triggerAtMs,
			category: meta?.category ?? "schedule",
			number: meta?.number ?? null,
			contactKey: meta?.contactKey ?? null,
			eventId: meta?.eventId ?? null,
			muteKey: meta?.muteKey ?? null,
			wishText: meta?.wishText ?? null,
			occasionType: meta?.occasionType ?? null,
			occasionKey: meta?.occasionKey ?? null
		});
		const rawMode = res && typeof res === "object" ? res.mode : void 0;
		const mode = rawMode === "alarm_clock" || rawMode === "exact" || rawMode === "inexact" || rawMode === "immediate" || rawMode === "unavailable" ? rawMode : "exact";
		return {
			scheduled: res && typeof res === "object" && typeof res.scheduled === "boolean" ? res.scheduled : mode !== "unavailable",
			mode
		};
	} catch {
		return {
			scheduled: false,
			mode: "unavailable"
		};
	}
}
async function scheduleNativeNotification(idKey, title, body, triggerAtMs, meta) {
	return (await scheduleNativeNotificationDetailed(idKey, title, body, triggerAtMs, meta)).scheduled;
}
async function cancelNativeNotification(idKey) {
	const plugin = getCapacitor()?.Plugins?.AppNotifications;
	if (!plugin || typeof plugin.cancelNotification !== "function") return;
	try {
		await plugin.cancelNotification({ id: hashNotificationId(idKey) });
	} catch {}
}
async function consumeDeliveredNativeNotificationKeys() {
	const plugin = getCapacitor()?.Plugins?.AppNotifications;
	if (!plugin || typeof plugin.getDeliveredKeys !== "function") return [];
	try {
		const res = await plugin.getDeliveredKeys();
		return Array.isArray(res?.keys) ? res.keys.filter((k) => typeof k === "string" && k.trim().length > 0) : [];
	} catch {
		return [];
	}
}
async function getNativeAlarmReliabilityStatus() {
	if (!isNativeCapacitor()) return {
		ready: false,
		notifications: "unsupported",
		exactAlarm: "granted",
		batteryOptimizationIgnored: true,
		oemFamily: "Web",
		isAggressiveOem: false
	};
	const appNotifs = getCapacitor()?.Plugins?.AppNotifications;
	if (appNotifs && typeof appNotifs.getAlarmReliabilityStatus === "function") try {
		const res = await appNotifs.getAlarmReliabilityStatus();
		return {
			ready: true,
			notifications: normalisePermState(res?.notifications),
			exactAlarm: res?.exactAlarm === "granted" ? "granted" : "denied",
			batteryOptimizationIgnored: Boolean(res?.batteryOptimizationIgnored),
			oemFamily: String(res?.oemFamily || "Android"),
			isAggressiveOem: Boolean(res?.isAggressiveOem)
		};
	} catch {}
	const [perm, brand, notif] = await Promise.all([
		getCallLogSyncPermissionStatus(),
		getNativeDeviceBrandInfo(),
		getNativeNotificationPermission()
	]);
	if (perm || brand) return {
		ready: true,
		notifications: perm ? perm.notifications : notif,
		exactAlarm: perm?.exactAlarm === "granted" ? "granted" : "denied",
		batteryOptimizationIgnored: Boolean(perm?.batteryOptimizationIgnored ?? brand?.batteryOptimizationIgnored),
		oemFamily: brand?.oemFamily || "Android",
		isAggressiveOem: Boolean(brand?.isAggressiveOem)
	};
	return {
		ready: false,
		notifications: notif,
		exactAlarm: "denied",
		batteryOptimizationIgnored: false,
		oemFamily: "Android",
		isAggressiveOem: false
	};
}
async function updateNativeMorningSummarySettings(opts) {
	const plugin = getCapacitor()?.Plugins?.AppNotifications;
	if (!plugin || typeof plugin.updateMorningSummarySettings !== "function") return false;
	try {
		const res = await plugin.updateMorningSummarySettings(opts);
		return Boolean(res?.saved);
	} catch {
		return false;
	}
}
async function consumePendingNotificationActions() {
	const plugin = getCapacitor()?.Plugins?.AppNotifications;
	if (!plugin || typeof plugin.getPendingActions !== "function") return [];
	try {
		const res = await plugin.getPendingActions();
		return Array.isArray(res?.actions) ? res.actions : [];
	} catch {
		return [];
	}
}
async function subscribeNativeNotificationActions(onAction) {
	const cap = getCapacitor();
	const plugin = cap?.Plugins?.AppNotifications;
	if (!plugin) return () => {};
	const handles = [];
	const flushPending = async () => {
		(await consumePendingNotificationActions()).forEach(onAction);
	};
	try {
		await flushPending();
		if (typeof plugin.addListener === "function") {
			const h = await plugin.addListener("notificationAction", onAction);
			if (h) handles.push(h);
		}
		const appPlugin = cap?.Plugins?.App;
		if (appPlugin && typeof appPlugin.addListener === "function") {
			const h = await appPlugin.addListener("appStateChange", ({ isActive }) => {
				if (isActive) flushPending();
			});
			if (h) handles.push(h);
		}
	} catch {}
	return () => {
		handles.forEach((h) => {
			try {
				h.remove?.();
			} catch {}
		});
	};
}
function hasNativeFileExportPlugin() {
	return typeof getCapacitor()?.Plugins?.FileExport?.saveAndShare === "function";
}
function hasNativeChunkedFileExportPlugin() {
	const plugin = getCapacitor()?.Plugins?.FileExport;
	return Boolean(plugin && typeof plugin.beginChunkedSave === "function" && typeof plugin.appendChunk === "function" && typeof plugin.finishChunkedSave === "function");
}
function bytesToBase64(bytes) {
	const chunkSize = 32768;
	let binary = "";
	for (let i = 0; i < bytes.length; i += chunkSize) {
		const chunk = bytes.subarray(i, i + chunkSize);
		binary += String.fromCharCode(...chunk);
	}
	return btoa(binary);
}
async function runNativeFileExport(opts) {
	const plugin = getCapacitor()?.Plugins?.FileExport;
	if (!plugin || typeof plugin.saveAndShare !== "function") return null;
	return plugin.saveAndShare(opts);
}
async function runNativeChunkedFileExport(opts) {
	const plugin = getCapacitor()?.Plugins?.FileExport;
	if (!plugin || typeof plugin.beginChunkedSave !== "function" || typeof plugin.appendChunk !== "function" || typeof plugin.finishChunkedSave !== "function") return null;
	const transferId = (await plugin.beginChunkedSave({ filename: opts.filename }))?.transferId;
	if (!transferId) return null;
	const chunkBytes = 196608;
	for (let offset = 0; offset < opts.bytes.length; offset += chunkBytes) {
		const slice = opts.bytes.subarray(offset, Math.min(opts.bytes.length, offset + chunkBytes));
		await plugin.appendChunk({
			transferId,
			base64Chunk: bytesToBase64(slice)
		});
	}
	return plugin.finishChunkedSave({
		transferId,
		filename: opts.filename,
		mimeType: opts.mimeType,
		shareTitle: opts.shareTitle,
		openShare: opts.openShare
	});
}
function hasNativePhoneContactsPlugin() {
	const cap = getCapacitor();
	if (!cap) return false;
	if (typeof cap.isPluginAvailable === "function") try {
		if (cap.isPluginAvailable("PhoneContacts")) return typeof cap.Plugins?.PhoneContacts?.pickContact === "function";
	} catch {}
	return typeof cap.Plugins?.PhoneContacts?.pickContact === "function";
}
async function pickNativePhoneContacts() {
	const plugin = getCapacitor()?.Plugins?.PhoneContacts;
	if (!plugin || typeof plugin.pickContact !== "function") throw new Error("NATIVE_PHONE_CONTACTS_UNAVAILABLE");
	const res = await plugin.pickContact();
	const list = Array.isArray(res?.contacts) ? res.contacts.filter((c) => c && typeof c.number === "string" && c.number.trim().length > 0).map((c) => ({
		name: typeof c.name === "string" && c.name.trim() ? c.name.trim() : String(c.number).trim(),
		number: String(c.number).trim()
	})) : [];
	return {
		cancelled: Boolean(res?.cancelled),
		contacts: list
	};
}
function hasNativeBulkContactsSync() {
	const cap = getCapacitor();
	if (!cap) return false;
	if (typeof cap.isPluginAvailable === "function") try {
		if (cap.isPluginAvailable("PhoneContacts")) return typeof cap.Plugins?.PhoneContacts?.getAllContacts === "function";
	} catch {}
	return typeof cap.Plugins?.PhoneContacts?.getAllContacts === "function";
}
function mapNativePhoneContactsResponse(res) {
	return {
		granted: res?.granted !== false,
		contacts: Array.isArray(res?.contacts) ? res.contacts.filter((c) => c && typeof c.number === "string" && c.number.trim().length > 0).map((c) => ({
			name: typeof c.name === "string" && c.name.trim() ? c.name.trim() : String(c.number).trim(),
			number: String(c.number).trim(),
			birthday: typeof c.birthday === "string" && c.birthday.trim() ? c.birthday.trim() : null
		})) : []
	};
}
async function syncAllNativePhoneContacts() {
	const plugin = getCapacitor()?.Plugins?.PhoneContacts;
	if (!plugin || typeof plugin.getAllContacts !== "function") throw new Error("NATIVE_BULK_CONTACTS_UNAVAILABLE");
	return mapNativePhoneContactsResponse(await plugin.getAllContacts());
}
async function syncAllNativePhoneContactsIfGranted() {
	const plugin = getCapacitor()?.Plugins?.PhoneContacts;
	if (!plugin) return {
		granted: false,
		contacts: []
	};
	if (typeof plugin.getAllContactsIfGranted === "function") return mapNativePhoneContactsResponse(await plugin.getAllContactsIfGranted());
	if (typeof plugin.hasContactsPermission === "function" && typeof plugin.getAllContacts === "function") {
		if (!(await plugin.hasContactsPermission())?.granted) return {
			granted: false,
			contacts: []
		};
		return mapNativePhoneContactsResponse(await plugin.getAllContacts());
	}
	return {
		granted: false,
		contacts: []
	};
}
async function getNativeContactsPermission() {
	const plugin = getCapacitor()?.Plugins?.PhoneContacts;
	if (!plugin || typeof plugin.hasContactsPermission !== "function") return "unsupported";
	try {
		return (await plugin.hasContactsPermission())?.granted ? "granted" : "prompt";
	} catch {
		return "unsupported";
	}
}
async function requestNativeContactsPermission() {
	const plugin = getCapacitor()?.Plugins?.PhoneContacts;
	if (!plugin) return "unsupported";
	try {
		if (typeof plugin.requestContactsPermission === "function") return (await plugin.requestContactsPermission())?.granted ? "granted" : "denied";
		if (typeof plugin.getAllContacts === "function") return (await plugin.getAllContacts())?.granted ? "granted" : "denied";
		return "unsupported";
	} catch {
		return "denied";
	}
}
async function syncNativeHomeWidget(snapshot) {
	if (!isNativeCapacitor()) return {
		updated: false,
		widgetCount: 0
	};
	const plugin = getCapacitor()?.Plugins?.HomeWidgetBridge;
	if (!plugin || typeof plugin.updateSnapshot !== "function") return {
		updated: false,
		widgetCount: 0
	};
	try {
		const res = await plugin.updateSnapshot(snapshot);
		return {
			updated: Boolean(res?.updated),
			widgetCount: typeof res?.widgetCount === "number" ? res.widgetCount : 0
		};
	} catch {
		return {
			updated: false,
			widgetCount: 0
		};
	}
}
async function getNativeHomeWidgetStatus() {
	if (!isNativeCapacitor()) return {
		supported: false,
		widgetCount: 0,
		canPinWidget: false
	};
	const plugin = getCapacitor()?.Plugins?.HomeWidgetBridge;
	if (!plugin || typeof plugin.getStatus !== "function") return {
		supported: false,
		widgetCount: 0,
		canPinWidget: false
	};
	try {
		const res = await plugin.getStatus();
		return {
			supported: Boolean(res?.supported),
			widgetCount: typeof res?.widgetCount === "number" ? res.widgetCount : 0,
			canPinWidget: Boolean(res?.canPinWidget)
		};
	} catch {
		return {
			supported: false,
			widgetCount: 0,
			canPinWidget: false
		};
	}
}
async function requestPinNativeHomeWidget() {
	if (!isNativeCapacitor()) return false;
	const plugin = getCapacitor()?.Plugins?.HomeWidgetBridge;
	if (!plugin || typeof plugin.requestPinWidget !== "function") return false;
	try {
		const res = await plugin.requestPinWidget();
		return Boolean(res?.requested);
	} catch {
		return false;
	}
}
// src/lib/ethiopia.ts
function formatCarrierShort(value) {
	const trimmed = value.trim();
	if (/ethio\s*telecom/i.test(trimmed)) return "ETC";
	if (/safaricom/i.test(trimmed)) return "SFC";
	return trimmed;
}
var DEFAULT_TARIFFS = {
	sim1RatePerMin: .5,
	sim2RatePerMin: .55,
	billingMode: "per-second",
	monthlyBudgetEtb: 500
};
var CARRIER_PRESETS = [
	{
		id: "ethio-standard",
		name: "ETC Standard",
		description: "0.50 ETB/min per-second billing on SIM 1",
		tariffs: {
			sim1RatePerMin: .5,
			sim2RatePerMin: .5,
			billingMode: "per-second",
			monthlyBudgetEtb: 500
		},
		simLabels: {
			sim1Label: "ETC",
			sim2Label: "SIM 2"
		}
	},
	{
		id: "safaricom-standard",
		name: "SFC Standard",
		description: "0.55 ETB/min per-second billing on SIM 1",
		tariffs: {
			sim1RatePerMin: .55,
			sim2RatePerMin: .55,
			billingMode: "per-second",
			monthlyBudgetEtb: 500
		},
		simLabels: {
			sim1Label: "SFC",
			sim2Label: "SIM 2"
		}
	},
	{
		id: "dual-ethio-safaricom",
		name: "Dual: ETC + SFC",
		description: "SIM 1 ETC (0.50) · SIM 2 SFC (0.55)",
		tariffs: {
			sim1RatePerMin: .5,
			sim2RatePerMin: .55,
			billingMode: "per-second",
			monthlyBudgetEtb: 600
		},
		simLabels: {
			sim1Label: "ETC",
			sim2Label: "SFC"
		}
	},
	{
		id: "business-heavy",
		name: "Business / Heavy Caller",
		description: "0.45 / 0.50 ETB/min · 1,200 ETB budget",
		tariffs: {
			sim1RatePerMin: .45,
			sim2RatePerMin: .5,
			billingMode: "per-second",
			monthlyBudgetEtb: 1200
		},
		simLabels: {
			sim1Label: "ETC Work",
			sim2Label: "SFC Line"
		}
	}
];
function formatSimDisplay(sim, labels) {
	if (!sim) return "";
	const custom = formatCarrierShort(sim === "SIM 1" ? labels.sim1Label.trim() : labels.sim2Label.trim());
	if (!custom || custom === sim) return sim;
	return `${sim} (${custom})`;
}
function formatSimCompact(sim, labels) {
	if (!sim) return "";
	const slotCompact = sim.replace(/\s+/g, "");
	const custom = formatCarrierShort(sim === "SIM 1" ? labels.sim1Label.trim() : labels.sim2Label.trim());
	if (!custom || custom === sim || custom.replace(/\s+/g, "") === slotCompact) return slotCompact;
	return `${slotCompact}(${custom})`;
}
/** Normalise Ethiopian numbers to compact digits for carrier matching & contact comparison. */
function normaliseEthPhone(raw) {
	const trimmed = raw.trim();
	if (!trimmed) return "";
	const hasLeadingPlus = trimmed.startsWith("+");
	const digitsOnly = trimmed.replace(/\D/g, "");
	if (!digitsOnly) return trimmed.replace(/[\s()-]/g, "");
	let national = null;
	if (digitsOnly.startsWith("00251") && digitsOnly.length > 5) national = digitsOnly.slice(5);
	else if (digitsOnly.startsWith("251") && digitsOnly.length >= 11) national = digitsOnly.slice(3);
	if (national !== null) {
		const stripped = national.startsWith("0") ? national.slice(1) : national;
		if (stripped.length === 9 && (stripped.startsWith("9") || stripped.startsWith("7"))) return `0${stripped}`;
		if (national.startsWith("0") && national.length === 10) return national;
		return national.startsWith("0") ? national : `0${national}`;
	}
	if (digitsOnly.startsWith("0")) return digitsOnly;
	if (!hasLeadingPlus && digitsOnly.length === 9 && (digitsOnly.startsWith("9") || digitsOnly.startsWith("7"))) return `0${digitsOnly}`;
	return hasLeadingPlus ? `+${digitsOnly}` : digitsOnly;
}
function isHiddenCallerNumber(value) {
	const lower = (value ?? "").trim().toLowerCase();
	if (!lower) return true;
	return lower === "private number" || lower === "private" || lower === "unknown" || lower === "hidden" || lower === "restricted" || lower === "anonymous" || lower === "payphone" || lower === "-1" || lower === "-2" || lower === "-3";
}
function detectCarrier(number) {
	if (isHiddenCallerNumber(number)) return "International / Other";
	const local = normaliseEthPhone(number);
	if (/^09\d{8}$/.test(local)) return "ETC";
	if (/^07\d{8}$/.test(local)) return "SFC";
	if (/^0[1-5]\d{7,8}$/.test(local)) return "Landline";
	return "International / Other";
}
function estimateCallCostEtb(call, tariffs) {
	if (call.direction !== "outgoing" || call.duration <= 0) return 0;
	const rate = call.sim === "SIM 2" ? tariffs.sim2RatePerMin : tariffs.sim1RatePerMin;
	if (rate <= 0) return 0;
	const minutes = tariffs.billingMode === "per-minute" ? Math.ceil(call.duration / 60) : call.duration / 60;
	return Number((minutes * rate).toFixed(2));
}
function formatEtb(amount) {
	return `${amount.toFixed(2)} ETB`;
}
var VOICE_BUNDLE_PRESETS = [
	{
		id: "ethio-daily-25",
		carrier: "ETC",
		period: "daily",
		name: "ETC Daily 25 Min",
		totalMinutes: 25,
		priceEtb: 15,
		days: 1
	},
	{
		id: "ethio-night-60",
		carrier: "ETC",
		period: "night",
		name: "ETC Night 60 Min",
		totalMinutes: 60,
		priceEtb: 10,
		days: 1
	},
	{
		id: "ethio-weekly-100",
		carrier: "ETC",
		period: "weekly",
		name: "ETC Weekly 100 Min",
		totalMinutes: 100,
		priceEtb: 45,
		days: 7
	},
	{
		id: "ethio-monthly-500",
		carrier: "ETC",
		period: "monthly",
		name: "ETC Monthly 500 Min",
		totalMinutes: 500,
		priceEtb: 180,
		days: 30
	},
	{
		id: "safaricom-daily-20",
		carrier: "SFC",
		period: "daily",
		name: "SFC Daily 20 Min",
		totalMinutes: 20,
		priceEtb: 12,
		days: 1
	},
	{
		id: "safaricom-night-60",
		carrier: "SFC",
		period: "night",
		name: "SFC Night 60 Min",
		totalMinutes: 60,
		priceEtb: 10,
		days: 1
	},
	{
		id: "safaricom-weekly-120",
		carrier: "SFC",
		period: "weekly",
		name: "SFC Weekly 120 Min",
		totalMinutes: 120,
		priceEtb: 50,
		days: 7
	},
	{
		id: "safaricom-monthly-450",
		carrier: "SFC",
		period: "monthly",
		name: "SFC Monthly 450 Min",
		totalMinutes: 450,
		priceEtb: 175,
		days: 30
	}
];
function computeBundleStatus(slot, bundle, calls, billingMode, now = Date.now()) {
	const start = bundle.startedAt || 0;
	const end = bundle.expiresAt || Number.POSITIVE_INFINITY;
	let usedMinutes = 0;
	calls.forEach((call) => {
		if (call.direction !== "outgoing" || call.duration <= 0) return;
		if (call.sim !== slot) return;
		if (call.timestamp < start || call.timestamp > end) return;
		usedMinutes += billingMode === "per-minute" ? Math.ceil(call.duration / 60) : call.duration / 60;
	});
	const roundedUsed = Number(usedMinutes.toFixed(1));
	const total = Math.max(1, bundle.totalMinutes);
	const remaining = Math.max(0, Number((bundle.totalMinutes - usedMinutes).toFixed(1)));
	const percentRemaining = Math.max(0, Math.min(100, Math.round(remaining / total * 100)));
	const isExpired = bundle.expiresAt > 0 && now > bundle.expiresAt;
	const remainingMs = bundle.expiresAt > 0 ? Math.max(0, bundle.expiresAt - now) : 0;
	return {
		usedMinutes: roundedUsed,
		remainingMinutes: remaining,
		percentRemaining,
		daysLeft: bundle.expiresAt > 0 ? Math.max(0, Math.ceil(remainingMs / 864e5)) : 0,
		hoursLeft: bundle.expiresAt > 0 ? Math.max(0, Math.ceil(remainingMs / 36e5)) : 0,
		isExpired,
		isExpiringSoon: bundle.expiresAt > 0 && !isExpired && remainingMs <= 864e5,
		isLowMinutes: !isExpired && percentRemaining < 15,
		effectiveRatePerMin: bundle.priceEtb > 0 && total > 0 ? Number((bundle.priceEtb / total).toFixed(2)) : 0
	};
}
function getActiveBundleAlerts(voiceBundles, calls, tariffs, simLabels, now = Date.now()) {
	const alerts = [];
	[{
		slotKey: "sim1",
		sim: "SIM 1"
	}, {
		slotKey: "sim2",
		sim: "SIM 2"
	}].forEach(({ slotKey, sim }) => {
		const bundle = voiceBundles[slotKey];
		if (!bundle.enabled) return;
		const status = computeBundleStatus(sim, bundle, calls, tariffs.billingMode, now);
		const simDisplay = formatSimDisplay(sim, simLabels);
		if (status.isExpired) alerts.push({
			slotKey,
			sim,
			simDisplay,
			bundleName: bundle.name,
			severity: "expired",
			headline: `${simDisplay} bundle expired`,
			detail: `${bundle.name} ended · renew or reset timer to avoid standard airtime rates`
		});
		else if (status.isLowMinutes) alerts.push({
			slotKey,
			sim,
			simDisplay,
			bundleName: bundle.name,
			severity: "low",
			headline: `${simDisplay} low minutes (${status.percentRemaining}%)`,
			detail: `${status.remainingMinutes} of ${bundle.totalMinutes} min left on ${bundle.name}`
		});
		else if (status.isExpiringSoon) alerts.push({
			slotKey,
			sim,
			simDisplay,
			bundleName: bundle.name,
			severity: "expiring",
			headline: `${simDisplay} expires in ${status.hoursLeft}h`,
			detail: `${status.remainingMinutes} min still unused on ${bundle.name}`
		});
	});
	return alerts;
}
function computePrefixCarrierSplit(calls, tariffs) {
	const buckets = {
		ETC: {
			calls: 0,
			minutes: 0,
			spend: 0
		},
		SFC: {
			calls: 0,
			minutes: 0,
			spend: 0
		},
		Other: {
			calls: 0,
			minutes: 0,
			spend: 0
		}
	};
	calls.forEach((call) => {
		if (call.direction !== "outgoing" || call.duration <= 0) return;
		const rawCarrier = detectCarrier(call.number);
		const key = rawCarrier === "ETC" ? "ETC" : rawCarrier === "SFC" ? "SFC" : "Other";
		buckets[key].calls += 1;
		buckets[key].minutes += call.duration / 60;
		buckets[key].spend += estimateCallCostEtb(call, tariffs);
	});
	const totalMinutes = buckets.ETC.minutes + buckets.SFC.minutes + buckets.Other.minutes;
	const pct = (m) => totalMinutes > 0 ? Math.round(m / totalMinutes * 100) : 0;
	return [
		{
			carrier: "ETC",
			label: "Ethio Telecom",
			prefixHint: "09x",
			outgoingCalls: buckets.ETC.calls,
			outgoingMinutes: Number(buckets.ETC.minutes.toFixed(1)),
			sharePercent: pct(buckets.ETC.minutes),
			estimatedSpendEtb: Number(buckets.ETC.spend.toFixed(2))
		},
		{
			carrier: "SFC",
			label: "Safaricom",
			prefixHint: "07x",
			outgoingCalls: buckets.SFC.calls,
			outgoingMinutes: Number(buckets.SFC.minutes.toFixed(1)),
			sharePercent: pct(buckets.SFC.minutes),
			estimatedSpendEtb: Number(buckets.SFC.spend.toFixed(2))
		},
		{
			carrier: "Other",
			label: "Landline & Other",
			prefixHint: "01–05 / Intl",
			outgoingCalls: buckets.Other.calls,
			outgoingMinutes: Number(buckets.Other.minutes.toFixed(1)),
			sharePercent: pct(buckets.Other.minutes),
			estimatedSpendEtb: Number(buckets.Other.spend.toFixed(2))
		}
	];
}
/**
* Compares the user's actual last-30-day outgoing minutes on ETC (09x) and SFC (07x)
* against standard pay-as-you-go tariffs and recommends the most cost-effective voice bundle.
*/
function computeBundleSavingsAdvice(callsLast30d, tariffs, voiceBundles, simLabels) {
	const split = computePrefixCarrierSplit(callsLast30d, tariffs);
	const sim1Carrier = /sfc|safaricom/i.test(simLabels.sim1Label) ? "SFC" : "ETC";
	const sim2Carrier = /etc|ethio/i.test(simLabels.sim2Label) ? "ETC" : "SFC";
	const recommendations = [];
	["ETC", "SFC"].forEach((carrier) => {
		const item = split.find((s) => s.carrier === carrier);
		if (!item || item.outgoingMinutes < 15) return;
		const targetSlotKey = sim1Carrier === carrier ? "sim1" : sim2Carrier === carrier ? "sim2" : carrier === "ETC" ? "sim1" : "sim2";
		if (voiceBundles[targetSlotKey].enabled) return;
		const ratePerMin = targetSlotKey === "sim1" ? Math.max(.1, tariffs.sim1RatePerMin) : Math.max(.1, tariffs.sim2RatePerMin);
		const payAsYouGoEtb = Number((item.estimatedSpendEtb > 0 ? item.estimatedSpendEtb : item.outgoingMinutes * ratePerMin).toFixed(2));
		const eligiblePresets = VOICE_BUNDLE_PRESETS.filter((p) => p.carrier === carrier && p.period !== "night");
		let best = null;
		eligiblePresets.forEach((preset) => {
			const cyclesPerMonth = preset.days >= 28 ? 1 : Number((30 / preset.days).toFixed(1));
			const monthlyIncludedMinutes = preset.totalMinutes * cyclesPerMonth;
			const overageMinutes = Math.max(0, item.outgoingMinutes - monthlyIncludedMinutes);
			const projectedBundleEtb = Number((preset.priceEtb * cyclesPerMonth + overageMinutes * ratePerMin).toFixed(2));
			const estimatedSavingsEtb = Number((payAsYouGoEtb - projectedBundleEtb).toFixed(2));
			if (estimatedSavingsEtb < 8) return;
			if (!best || estimatedSavingsEtb > best.estimatedSavingsEtb) best = {
				carrier,
				carrierLabel: carrier === "ETC" ? "Ethio Telecom (09x)" : "Safaricom (07x)",
				targetSlotKey,
				preset,
				monthlyMinutes: item.outgoingMinutes,
				payAsYouGoEtb,
				projectedBundleEtb,
				estimatedSavingsEtb,
				cyclesPerMonth
			};
		});
		if (best) recommendations.push(best);
	});
	return recommendations.sort((a, b) => b.estimatedSavingsEtb - a.estimatedSavingsEtb);
}
var ETHIOPIAN_USSD_CODES = [
	{
		id: "ethio-bal",
		carrier: "ETC",
		label: "Check Balance",
		code: "*804#",
		description: "View airtime & bonus balance"
	},
	{
		id: "ethio-pkg",
		carrier: "ETC",
		label: "Packages Menu",
		code: "*999#",
		description: "Voice, data & holiday bundles"
	},
	{
		id: "ethio-cmb",
		carrier: "ETC",
		label: "Call Me Back",
		code: "*806#",
		description: "Send free call-me-back request"
	},
	{
		id: "ethio-transfer",
		carrier: "ETC",
		label: "Transfer Airtime",
		code: "*808#",
		description: "Share balance with another line"
	},
	{
		id: "ethio-care",
		carrier: "ETC",
		label: "Customer Care",
		code: "994",
		description: "ETC helpline"
	},
	{
		id: "safari-bal",
		carrier: "SFC",
		label: "Check Balance",
		code: "*704#",
		description: "View SFC airtime & bundles"
	},
	{
		id: "safari-pkg",
		carrier: "SFC",
		label: "Bundles & Offers",
		code: "*777#",
		description: "Buy voice or data packages"
	},
	{
		id: "safari-cmb",
		carrier: "SFC",
		label: "Call Me Back",
		code: "*707#",
		description: "Request callback when out of credit"
	},
	{
		id: "safari-care",
		carrier: "SFC",
		label: "Customer Care",
		code: "700",
		description: "SFC support"
	}
];
/** Encode `#` as `%23` so mobile phone dialers preserve USSD hashes. */
function toDialableUssdHref(code) {
	return `tel:${code.trim().replace(/#/g, "%23")}`;
}
/** Convert Ethiopian or international phone number to wa.me digit format. */
function toWhatsAppPhoneDigits(raw) {
	const local = normaliseEthPhone(raw);
	if (/^0[79]\d{8}$/.test(local)) return `251${local.slice(1)}`;
	return raw.replace(/\D/g, "");
}
var ETHIOPIAN_EMERGENCY_HOTLINES = [
	{
		id: "police",
		label: "Police Emergency",
		amharicLabel: "ፖሊስ",
		number: "991",
		category: "safety",
		description: "Federal & local police emergency dispatch"
	},
	{
		id: "fire",
		label: "Fire & Disaster",
		amharicLabel: "እሳትና ድንገተኛ",
		number: "939",
		category: "safety",
		description: "Fire brigade & rescue emergency response"
	},
	{
		id: "ambulance",
		label: "Ambulance (Red Cross)",
		amharicLabel: "አምቡላንስ (ቀይ መስቀል)",
		number: "907",
		category: "medical",
		description: "Ethiopian Red Cross 24/7 medical dispatch"
	},
	{
		id: "national-911",
		label: "National Emergency",
		amharicLabel: "አጠቃላይ ድንገተኛ",
		number: "911",
		category: "safety",
		description: "General emergency routing across major networks"
	},
	{
		id: "traffic-police",
		label: "Traffic Police",
		amharicLabel: "ትራፊክ ፖሊስ",
		number: "945",
		category: "safety",
		description: "Road accidents & traffic emergency assistance"
	},
	{
		id: "electric",
		label: "Electric Utility (EEU)",
		amharicLabel: "ኤሌክትሪክ",
		number: "905",
		category: "utility",
		description: "Power outage & electrical hazard reporting"
	},
	{
		id: "water",
		label: "Water & Sewerage",
		amharicLabel: "ውሃና ፍሳሽ",
		number: "906",
		category: "utility",
		description: "Water supply leaks & main line emergencies"
	},
	{
		id: "health-info",
		label: "Public Health Helpline",
		amharicLabel: "የጤና መረጃ",
		number: "952",
		category: "medical",
		description: "Health information, guidance & referrals"
	}
];
// node_modules/kenat/dist/index.js
var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", {
	value,
	configurable: true
});
var _KenatError = class _KenatError extends Error {
	constructor(message) {
		super(message);
		this.name = this.constructor.name;
	}
	toJSON() {
		return {
			type: this.name,
			message: this.message
		};
	}
};
__name(_KenatError, "KenatError");
var KenatError = _KenatError;
var _InvalidEthiopianDateError = class _InvalidEthiopianDateError extends KenatError {
	constructor(year, month, day) {
		super(`Invalid Ethiopian date: ${year}/${month}/${day}`);
		this.date = {
			year,
			month,
			day
		};
	}
	toJSON() {
		return {
			...super.toJSON(),
			date: this.date,
			validRange: {
				month: "1–13",
				day: "1–30 (or 5/6 for the 13th month)"
			}
		};
	}
};
__name(_InvalidEthiopianDateError, "InvalidEthiopianDateError");
var InvalidEthiopianDateError = _InvalidEthiopianDateError;
var _InvalidGregorianDateError = class _InvalidGregorianDateError extends KenatError {
	constructor(year, month, day) {
		super(`Invalid Gregorian date: ${year}/${month}/${day}`);
		this.date = {
			year,
			month,
			day
		};
	}
	toJSON() {
		return {
			...super.toJSON(),
			date: this.date,
			validRange: {
				month: "1–12",
				day: "1–31 (depending on month)"
			}
		};
	}
};
__name(_InvalidGregorianDateError, "InvalidGregorianDateError");
var InvalidGregorianDateError = _InvalidGregorianDateError;
var _InvalidDateFormatError = class _InvalidDateFormatError extends KenatError {
	constructor(inputString) {
		super(`Invalid date string format: "${inputString}". Expected 'yyyy/mm/dd' or 'yyyy-mm-dd'.`);
		this.inputString = inputString;
	}
	toJSON() {
		return {
			...super.toJSON(),
			inputString: this.inputString
		};
	}
};
__name(_InvalidDateFormatError, "InvalidDateFormatError");
var InvalidDateFormatError = _InvalidDateFormatError;
var _UnrecognizedInputError = class _UnrecognizedInputError extends KenatError {
	constructor(input) {
		super(`Unrecognized input type for Kenat constructor: ${typeof input}`);
		this.input = input;
	}
	toJSON() {
		return {
			...super.toJSON(),
			inputType: typeof this.input
		};
	}
};
__name(_UnrecognizedInputError, "UnrecognizedInputError");
var UnrecognizedInputError = _UnrecognizedInputError;
var _GeezConverterError = class _GeezConverterError extends KenatError {
	constructor(message) {
		super(message);
	}
};
__name(_GeezConverterError, "GeezConverterError");
var GeezConverterError = _GeezConverterError;
var _InvalidInputTypeError = class _InvalidInputTypeError extends KenatError {
	constructor(functionName, parameterName, expectedType, receivedValue) {
		super(`Invalid type for parameter '${parameterName}' in function '${functionName}'. Expected '${expectedType}' but got '${typeof receivedValue}'.`);
		this.functionName = functionName;
		this.parameterName = parameterName;
		this.expectedType = expectedType;
		this.receivedValue = receivedValue;
	}
	toJSON() {
		return {
			...super.toJSON(),
			functionName: this.functionName,
			parameterName: this.parameterName,
			expectedType: this.expectedType,
			receivedType: typeof this.receivedValue
		};
	}
};
__name(_InvalidInputTypeError, "InvalidInputTypeError");
var InvalidInputTypeError = _InvalidInputTypeError;
var _InvalidTimeError = class _InvalidTimeError extends KenatError {
	constructor(message) {
		super(message);
	}
};
__name(_InvalidTimeError, "InvalidTimeError");
var InvalidTimeError = _InvalidTimeError;
var _InvalidGridConfigError = class _InvalidGridConfigError extends KenatError {
	constructor(message) {
		super(message);
	}
};
__name(_InvalidGridConfigError, "InvalidGridConfigError");
var InvalidGridConfigError = _InvalidGridConfigError;
var _UnknownHolidayError = class _UnknownHolidayError extends KenatError {
	constructor(holidayKey) {
		super(`Unknown movable holiday key: "${holidayKey}"`);
		this.holidayKey = holidayKey;
	}
	toJSON() {
		return {
			...super.toJSON(),
			holidayKey: this.holidayKey
		};
	}
};
__name(_UnknownHolidayError, "UnknownHolidayError");
var UnknownHolidayError = _UnknownHolidayError;
function validateNumericInputs(funcName, dateParts) {
	for (const [name, value] of Object.entries(dateParts)) if (typeof value !== "number" || isNaN(value)) throw new InvalidInputTypeError(funcName, name, "number", value);
}
__name(validateNumericInputs, "validateNumericInputs");
function validateEthiopianDateObject(dateObj, funcName, paramName) {
	if (typeof dateObj !== "object" || dateObj === null) throw new InvalidInputTypeError(funcName, paramName, "object", dateObj);
	const d = dateObj;
	validateNumericInputs(funcName, {
		[`${paramName}.year`]: d.year,
		[`${paramName}.month`]: d.month,
		[`${paramName}.day`]: d.day
	});
}
__name(validateEthiopianDateObject, "validateEthiopianDateObject");
function dayOfYear(year, month, day) {
	const monthLengths = [
		31,
		isGregorianLeapYear(year) ? 29 : 28,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	];
	let doy = 0;
	for (let i = 0; i < month - 1; i++) doy += monthLengths[i];
	doy += day;
	return doy;
}
__name(dayOfYear, "dayOfYear");
function monthDayFromDayOfYear(year, dayOfYear2) {
	const monthLengths = [
		31,
		isGregorianLeapYear(year) ? 29 : 28,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	];
	let month = 1;
	while (dayOfYear2 > monthLengths[month - 1]) {
		dayOfYear2 -= monthLengths[month - 1];
		month++;
	}
	return {
		month,
		day: dayOfYear2
	};
}
__name(monthDayFromDayOfYear, "monthDayFromDayOfYear");
function isGregorianLeapYear(year) {
	return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
}
__name(isGregorianLeapYear, "isGregorianLeapYear");
function isEthiopianLeapYear(year) {
	return year % 4 === 3;
}
__name(isEthiopianLeapYear, "isEthiopianLeapYear");
function getEthiopianDaysInMonth(year, month) {
	if (month === 13) return isEthiopianLeapYear(year) ? 6 : 5;
	return 30;
}
__name(getEthiopianDaysInMonth, "getEthiopianDaysInMonth");
function getWeekday({ year, month, day }) {
	const g = toGC(year, month, day);
	return new Date(g.year, g.month - 1, g.day).getDay();
}
__name(getWeekday, "getWeekday");
function isValidEthiopianDate(year, month, day) {
	if (month < 1 || month > 13) return false;
	if (day < 1 || day > getEthiopianDaysInMonth(year, month)) return false;
	return true;
}
__name(isValidEthiopianDate, "isValidEthiopianDate");
function getGregorianDateOfEthiopianNewYear(ethiopianYear) {
	validateNumericInputs("getGregorianDateOfEthiopianNewYear", { ethiopianYear });
	const gregorianYear = ethiopianYear + 7;
	return {
		gregorianYear,
		month: 9,
		day: isGregorianLeapYear(gregorianYear + 1) ? 12 : 11
	};
}
__name(getGregorianDateOfEthiopianNewYear, "getGregorianDateOfEthiopianNewYear");
function toGC(ethYear, ethMonth, ethDay) {
	validateNumericInputs("toGC", {
		ethYear,
		ethMonth,
		ethDay
	});
	if (ethMonth < 1 || ethMonth > 13) throw new InvalidEthiopianDateError(ethYear, ethMonth, ethDay);
	const maxDay = ethMonth === 13 ? isEthiopianLeapYear(ethYear) ? 6 : 5 : 30;
	if (ethDay < 1 || ethDay > maxDay) throw new InvalidEthiopianDateError(ethYear, ethMonth, ethDay);
	const newYear = getGregorianDateOfEthiopianNewYear(ethYear);
	const daysSinceNewYear = (ethMonth - 1) * 30 + ethDay - 1;
	let gregorianDOY = dayOfYear(newYear.gregorianYear, newYear.month, newYear.day) + daysSinceNewYear;
	let gregorianYear = newYear.gregorianYear;
	const yearLength = isGregorianLeapYear(gregorianYear) ? 366 : 365;
	if (gregorianDOY > yearLength) {
		gregorianDOY -= yearLength;
		gregorianYear += 1;
	}
	const { month, day } = monthDayFromDayOfYear(gregorianYear, gregorianDOY);
	return {
		year: gregorianYear,
		month,
		day
	};
}
__name(toGC, "toGC");
function toEC(gYear, gMonth, gDay) {
	validateNumericInputs("toEC", {
		gYear,
		gMonth,
		gDay
	});
	const isValidDate = __name((y, m, d) => {
		const date = new Date(Date.UTC(y, m - 1, d));
		return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
	}, "isValidDate");
	const inputDate = new Date(Date.UTC(gYear, gMonth - 1, gDay));
	const minDate = new Date(Date.UTC(1900, 0, 1));
	const maxDate = new Date(Date.UTC(2100, 11, 31));
	if (!isValidDate(gYear, gMonth, gDay) || inputDate < minDate || inputDate > maxDate) throw new InvalidGregorianDateError(gYear, gMonth, gDay);
	const oneDay = 864e5;
	const oneYear = 365 * oneDay;
	const fourYears = 1461 * oneDay;
	const baseDate = new Date(Date.UTC(1971, 8, 12));
	const diff = inputDate.getTime() - baseDate.getTime();
	const fourYearCycles = Math.floor(diff / fourYears);
	let remainingYears = Math.floor((diff - fourYearCycles * fourYears) / oneYear);
	if (remainingYears === 4) remainingYears = 3;
	const remainingMonths = Math.floor((diff - fourYearCycles * fourYears - remainingYears * oneYear) / (30 * oneDay));
	const remainingDays = Math.floor((diff - fourYearCycles * fourYears - remainingYears * oneYear - remainingMonths * 30 * oneDay) / oneDay);
	return {
		year: 1964 + fourYearCycles * 4 + remainingYears,
		month: remainingMonths + 1,
		day: remainingDays + 1
	};
}
__name(toEC, "toEC");
var islamicFormatter = new Intl.DateTimeFormat("en-TN-u-ca-islamic", {
	day: "numeric",
	month: "numeric",
	year: "numeric"
});
function getHijriYear(date) {
	const parts = islamicFormatter.formatToParts(date);
	let hYear = null;
	parts.forEach(({ type, value }) => {
		if (type === "year") hYear = parseInt(value, 10);
	});
	return hYear;
}
__name(getHijriYear, "getHijriYear");
var hijriToGregorianCache = /* @__PURE__ */ new Map();
function hijriToGregorian(hYear, hMonth, hDay, gregorianYear) {
	const cacheKey = `${hYear}-${hMonth}-${hDay}-${gregorianYear}`;
	if (hijriToGregorianCache.has(cacheKey)) return hijriToGregorianCache.get(cacheKey) ?? null;
	const baseDate = new Date(gregorianYear - 1, 0, 1);
	for (let offset = 0; offset <= 730; offset++) {
		const testDate = new Date(baseDate);
		testDate.setDate(testDate.getDate() + offset);
		const parts = islamicFormatter.formatToParts(testDate);
		const hijriParts = {};
		parts.forEach(({ type, value }) => {
			if (type !== "literal") hijriParts[type] = parseInt(value, 10);
		});
		if (hijriParts.year === hYear && hijriParts.month === hMonth && hijriParts.day === hDay && testDate.getFullYear() === gregorianYear) {
			hijriToGregorianCache.set(cacheKey, testDate);
			return testDate;
		}
	}
	hijriToGregorianCache.set(cacheKey, null);
	return null;
}
__name(hijriToGregorian, "hijriToGregorian");
var monthNames = {
	english: [
		"Meskerem",
		"Tikimt",
		"Hidar",
		"Tahsas",
		"Tir",
		"Yekatit",
		"Megabit",
		"Miazia",
		"Ginbot",
		"Sene",
		"Hamle",
		"Nehase",
		"Pagume"
	],
	amharic: [
		"መስከረም",
		"ጥቅምት",
		"ህዳር",
		"ታህሳስ",
		"ጥር",
		"የካቲት",
		"መጋቢት",
		"ሚያዝያ",
		"ግንቦት",
		"ሰኔ",
		"ሀምሌ",
		"ነሐሴ",
		"ጳጉሜ"
	],
	gregorian: [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December"
	]
};
var daysOfWeek = {
	english: [
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday"
	],
	amharic: [
		"እሑድ",
		"ሰኞ",
		"ማክሰኞ",
		"ረቡዕ",
		"ሐሙስ",
		"ዓርብ",
		"ቅዳሜ"
	]
};
var HolidayTags = {
	PUBLIC: "public",
	RELIGIOUS: "religious",
	CHRISTIAN: "christian",
	MUSLIM: "muslim",
	STATE: "state",
	CULTURAL: "cultural",
	OTHER: "other"
};
var keyToTewsakMap = {
	nineveh: "NINEVEH",
	abiyTsome: "ABIY_TSOME",
	debreZeit: "DEBRE_ZEIT",
	hosanna: "HOSANNA",
	siklet: "SIKLET",
	fasika: "TINSAYE",
	rikbeKahnat: "RIKBE_KAHNAT",
	erget: "ERGET",
	paraclete: "PARACLETE",
	tsomeHawaryat: "TSOME_HAWARYAT",
	tsomeDihnet: "TSOME_DIHENET"
};
var holidayInfo = {
	enkutatash: {
		name: {
			amharic: "እንቁጣጣሽ",
			english: "Ethiopian New Year (Enkutatash)"
		},
		description: {
			amharic: "የኢትዮጵያ አዲስ ዓመት መጀመሪያ፤ የዝናብ ወቅት ማብቃቱን እና ዳግም መታደስን ያመለክታል።",
			english: "Marks the start of the Ethiopian year; symbolizes renewal and the end of the rainy season."
		}
	},
	meskel: {
		name: {
			amharic: "መስቀል",
			english: "Finding of the True Cross (Meskel)"
		},
		description: {
			amharic: "በ4ኛው መቶ ክፍለ ዘመን በንግሥት እሌኒ አማካኝነት የጌታችን መስቀል መገኘቱን ያከብራል።",
			english: "Commemorates the discovery of the True Cross by Empress Helena in the 4th century."
		}
	},
	beherbehereseb: {
		name: {
			amharic: "የብሔር ብሔረሰቦች ቀን",
			english: "Nations, Nationalities, and Peoples' Day"
		},
		description: {
			amharic: "የኢትዮጵያ ብሔር ብሔረሰቦችን ልዩነት የሚያከብር፣ እኩል መብታቸውን የሚያረጋግጥ እና በባህልና ቋንቋ አንድነትን የሚያጠናክር በዓል ነው።",
			english: "Acknowledges and celebrates the diversity of Ethiopia's ethnic groups, affirming their equal rights and fostering unity."
		}
	},
	gena: {
		name: {
			amharic: "ገና",
			english: "Ethiopian Christmas (Genna)"
		},
		description: {
			amharic: "የኢየሱስ ክርስቶስን ልደት የሚያከብር የኢትዮጵያ ኦርቶዶክስ ተዋሕዶ ቤተ ክርስቲያን በዓል።",
			english: "Ethiopian Orthodox Christmas celebrating the birth of Jesus Christ."
		}
	},
	timket: {
		name: {
			amharic: "ጥምቀት",
			english: "Ethiopian Epiphany (Timket)"
		},
		description: {
			amharic: "የኢየሱስ ክርስቶስን በዮርዳኖስ ወንዝ መጠመቁን ያከብራል።",
			english: "Commemorates the baptism of Jesus in the Jordan River."
		}
	},
	martyrsDay: {
		name: {
			amharic: "የሰማዕታት ቀን",
			english: "Martyrs' Day"
		},
		description: {
			amharic: "ለኢትዮጵያ ነፃነትና ክብር ሕይወታቸውን የሠዉ ሰማዕታትን ያስባል።",
			english: "Honors those who sacrificed their lives for Ethiopia’s freedom and independence."
		}
	},
	adwa: {
		name: {
			amharic: "የአድዋ ድል በዓል",
			english: "Victory of Adwa"
		},
		description: {
			amharic: "በ1896 ዓ.ም. ኢትዮጵያ በጣሊያን ቅኝ ገዥዎች ላይ የተቀዳጀችውን ድል ያከብራል።",
			english: "Celebrates Ethiopia’s victory over Italian colonizers in 1896."
		}
	},
	labour: {
		name: {
			amharic: "የሰራተኞች ቀን",
			english: "International Labour Day"
		},
		description: {
			amharic: "ዓለም አቀፍ የሠራተኞችና የሥራ መብቶች ቀን ነው።",
			english: "A global celebration of workers and labor rights."
		}
	},
	patriots: {
		name: {
			amharic: "የአርበኞች ቀን",
			english: "Patriots' Victory Day"
		},
		description: {
			amharic: "የጣሊያን ወረራን የተቋቋሙ ኢትዮጵያውያን አርበኞችን ድል ያስባል።",
			english: "Honors Ethiopian resistance fighters who defeated Italian occupation."
		}
	},
	nineveh: {
		name: {
			amharic: "ጾመ ነነዌ",
			english: "Fast of Nineveh"
		},
		description: {
			amharic: "የነነዌ ሰዎች ንስሐ መግባታቸውን የሚያስታውስ የሦስት ቀን ጾም ነው።",
			english: "A three-day fast commemorating the repentance of the people of Nineveh."
		}
	},
	abiyTsome: {
		name: {
			amharic: "ዐቢይ ጾም",
			english: "Great Lent"
		},
		description: {
			amharic: "ከፋሲካ በፊት የሚጾም የ55 ቀናት የጾም ወቅት ነው።",
			english: "The Great Lent, a 55-day fasting period before Easter."
		}
	},
	debreZeit: {
		name: {
			amharic: "ደብረ ዘይት",
			english: "Mid-Lent Sunday"
		},
		description: {
			amharic: "ኢየሱስ በደብረ ዘይት ተራራ ያስተማረውን ትምህርት የሚያስታውስ የዐቢይ ጾም አጋማሽ እሑድ።",
			english: "Mid-Lent Sunday, commemorating Jesus's sermon on the Mount of Olives."
		}
	},
	hosanna: {
		name: {
			amharic: "ሆሳዕና",
			english: "Palm Sunday"
		},
		description: {
			amharic: "ኢየሱስ በክብር ወደ ኢየሩሳሌም መግባቱን የሚያስታውስ በዓል።",
			english: "Palm Sunday, commemorating Jesus's triumphal entry into Jerusalem."
		}
	},
	siklet: {
		name: {
			amharic: "ስቅለት",
			english: "Good Friday"
		},
		description: {
			amharic: "የኢየሱስ ክርስቶስን ስቅለት የሚያስታውስ ነው።",
			english: "Marks the crucifixion of Jesus Christ."
		}
	},
	fasika: {
		name: {
			amharic: "ፋሲካ",
			english: "Ethiopian Easter"
		},
		description: {
			amharic: "የኢየሱስ ክርስቶስን ከሙታን መነሣት ያከብራል። በኢትዮጵያ ውስጥ ካሉ ክርስቲያናዊ በዓላት አንዱና ዋነኛው ነው።",
			english: "Celebrates the resurrection of Jesus Christ. One of the most important Christian holidays in Ethiopia."
		}
	},
	rikbeKahnat: {
		name: {
			amharic: "ርክበ ካህናት",
			english: "Meeting of the Priests"
		},
		description: {
			amharic: "ከፋሲካ 24 ቀናት በኋላ የሚከበር የካህናት መሰባሰብ በዓል ነው።",
			english: "The Meeting of the Priests, 24 days after Easter."
		}
	},
	erget: {
		name: {
			amharic: "ዕርገት",
			english: "Ascension"
		},
		description: {
			amharic: "ከፋሲካ 40 ቀናት በኋላ ኢየሱስ ወደ ሰማይ ማረጉን ያከብራል።",
			english: "The Ascension of Jesus into heaven, 40 days after Easter."
		}
	},
	paraclete: {
		name: {
			amharic: "ጰራቅሊጦስ",
			english: "Pentecost"
		},
		description: {
			amharic: "መንፈስ ቅዱስ በሐዋርያት ላይ መውረዱን የሚያከብር በዓል፣ ከፋሲካ 50 ቀናት በኋላ።",
			english: "Pentecost, celebrating the descent of the Holy Spirit upon the Apostles, 50 days after Easter."
		}
	},
	tsomeHawaryat: {
		name: {
			amharic: "ጾመ ሐዋርያት",
			english: "Apostles' Fast"
		},
		description: {
			amharic: "ከጰራቅሊጦስ ማግስት የሚጀምር የሐዋርያት ጾም ነው።",
			english: "The Fast of the Apostles, which begins the day after Pentecost."
		}
	},
	tsomeDihnet: {
		name: {
			amharic: "ጾመ ድኅነት",
			english: "Fast of Salvation"
		},
		description: {
			amharic: "በየሳምንቱ ረቡዕ እና ዓርብ የሚጾም የድኅነት ጾም ነው።",
			english: "The Fast of Salvation, observed on Wednesdays and Fridays."
		}
	},
	eidFitr: {
		name: {
			amharic: "ዒድ አል ፈጥር",
			english: "Eid al-Fitr"
		},
		description: {
			amharic: "የረመዳን ጾም ወር መገባደድን የሚያመለክት በዓል።",
			english: "Marks the end of Ramadan, the month of fasting for Muslims."
		}
	},
	eidAdha: {
		name: {
			amharic: "ዒድ አል አድሐ",
			english: "Eid al-Adha"
		},
		description: {
			amharic: "አብርሃም ለእግዚአብሔር በመታዘዝ ልጁን ለመሠዋት ፈቃደኝነቱን የሚያስታውስ በዓል።",
			english: "Commemorates Abraham’s willingness to sacrifice his son as an act of obedience to God."
		}
	},
	moulid: {
		name: {
			amharic: "መውሊድ",
			english: "Birth of the Prophet"
		},
		description: {
			amharic: "የነቢዩ ሙሐመድን የልደት በዓል ያከብራል።",
			english: "Celebrates the birthday of the Prophet Mohammed."
		}
	},
	jummah: {
		name: {
			amharic: "ጁምዓ",
			english: "Jummah"
		},
		description: {
			amharic: "ሳምንታዊ የሙስሊሞች የጋራ ስግደት።",
			english: "The weekly Muslim congregational prayer."
		}
	}
};
Object.freeze(Object.keys(holidayInfo).reduce((acc, key) => {
	acc[key] = key;
	return acc;
}, {}));
var evangelistNames = {
	english: {
		1: "Matthew",
		2: "Mark",
		3: "Luke",
		0: "John"
	},
	amharic: {
		1: "ማቴዎስ",
		2: "ማርቆስ",
		3: "ሉቃስ",
		0: "ዮሐንስ"
	}
};
var tewsakMap = {
	Sunday: 7,
	Monday: 6,
	Tuesday: 5,
	Wednesday: 4,
	Thursday: 3,
	Friday: 2,
	Saturday: 8
};
var movableHolidayTewsak = {
	NINEVEH: 0,
	ABIY_TSOME: 14,
	DEBRE_ZEIT: 41,
	HOSANNA: 62,
	SIKLET: 67,
	TINSAYE: 69,
	RIKBE_KAHNAT: 93,
	ERGET: 108,
	PARACLETE: 118,
	TSOME_HAWARYAT: 119,
	TSOME_DIHENET: 121
};
var movableHolidays = {
	nineveh: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
	abiyTsome: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
	debreZeit: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
	hosanna: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
	siklet: { tags: [
		HolidayTags.RELIGIOUS,
		HolidayTags.CHRISTIAN,
		HolidayTags.PUBLIC
	] },
	fasika: { tags: [
		HolidayTags.PUBLIC,
		HolidayTags.RELIGIOUS,
		HolidayTags.CHRISTIAN
	] },
	rikbeKahnat: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
	erget: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
	paraclete: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
	tsomeHawaryat: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
	tsomeDihnet: { tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN] },
	eidFitr: { tags: [
		HolidayTags.PUBLIC,
		HolidayTags.RELIGIOUS,
		HolidayTags.MUSLIM
	] },
	eidAdha: { tags: [
		HolidayTags.PUBLIC,
		HolidayTags.RELIGIOUS,
		HolidayTags.MUSLIM
	] },
	moulid: { tags: [
		HolidayTags.PUBLIC,
		HolidayTags.RELIGIOUS,
		HolidayTags.MUSLIM
	] }
};
var FastingKeys = {
	ABIY_TSOME: "ABIY_TSOME",
	TSOME_HAWARYAT: "TSOME_HAWARYAT",
	TSOME_NEBIYAT: "TSOME_NEBIYAT",
	NINEVEH: "NINEVEH",
	FILSETA: "FILSETA",
	RAMADAN: "RAMADAN",
	TSOME_DIHENET: "TSOME_DIHENET"
};
var fastingInfo = {
	ABIY_TSOME: {
		name: {
			amharic: "ዐቢይ ጾም (ሁዳዴ)",
			english: "Great Lent (Abiy Tsome)"
		},
		description: {
			amharic: "ከፋሲካ በፊት የሚጾም 55 ቀናት የጾም ወቅት ነው።",
			english: "A 55-day fasting season observed before Easter in the Ethiopian Orthodox Church."
		},
		tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN]
	},
	NINEVEH: {
		name: {
			amharic: "ጾመ ነነዌ",
			english: "Fast of Nineveh"
		},
		description: {
			amharic: "የነነዌ ሰዎች ለሰሩት ሐጢያት የእግዚአብሔርን ምህረትና ይቅርታ ለመጠየቅ የፆሙትን ለማስታወስ ነው።",
			english: "A three-day fast commemorating the repentance of the people of Nineveh."
		},
		tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN]
	},
	TSOME_HAWARYAT: {
		name: {
			amharic: "ጾመ ሐዋርያት",
			english: "Apostles' Fast (Tsome Hawaryat)"
		},
		description: {
			amharic: "ክርስቶስ ከሙታን ተለይቶ ከተነሳ በሃላ ቅዱሳን ሀዋርያት ሰማያዊ ተልእኮ ስለተሰማቸው ከ50ቀን በሃላ በበአለ ጰራቅሊጦስ ማግስት መፆም ጀመሩ።",
			english: "Begins after Pentecost and lasts until Hamle 4 in the Ethiopian calendar."
		},
		tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN]
	},
	TSOME_NEBIYAT: {
		name: {
			amharic: "የገና-ፆም (ጾመ ነቢያት)",
			english: "Fast of the Prophets (Tsome Nebiyat)"
		},
		description: {
			amharic: "ከህዳር 15 እስከ ታሕሳስ 28 ድረስ የሚጠብቅ የቋሚ ጾም ነው።",
			english: "A fixed fast observed from Hidar 15 to Tahsas 28."
		},
		tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN]
	},
	FILSETA: {
		name: {
			amharic: "ፍልሰታ",
			english: "Filseta"
		},
		description: {
			amharic: "ፆመ ፍልሰታ /ከነሐሴ 1 እስከ ነሐሴ 14 ቀን/ የእመቤታችን ዕረፍት፣ ትንሣኤና ዕርገቷ የሚታሰብበት ወቅት ነው፡፡",
			english: "A fixed 14-day fast (Nehase 1–14) commemorating the Dormition, Resurrection, and Assumption of the Virgin Mary; a season of prayer and intercession."
		},
		tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN]
	},
	RAMADAN: {
		name: {
			amharic: "ረመዳን",
			english: "Ramadan"
		},
		description: {
			amharic: "ረመዳን በሂጅራ አቆጣጠር ዘጠነኛው ወር እና በሙስሊሞች ዘንድ የጾም፣ ጸሎት ወር ነው",
			english: "The Islamic month of fasting from dawn to sunset; a time of prayer, reflection, and charity."
		},
		tags: [HolidayTags.RELIGIOUS, HolidayTags.MUSLIM]
	},
	TSOME_DIHENET: {
		name: {
			amharic: "ጾመ ድኅነት (ረቡእ·ዓርብ)",
			english: "Fast of Salvation (Wed & Fri)"
		},
		description: {
			amharic: "ከበአለ ሀምሳ ውጭ በሳምንት ረቡእ እና አርብ የምንፆመው ነው።",
			english: "A fast observed on Wednesdays and Fridays outside of the 50 days after Easter."
		},
		tags: [HolidayTags.RELIGIOUS, HolidayTags.CHRISTIAN]
	}
};
var symbols = {
	ones: [
		"",
		"፩",
		"፪",
		"፫",
		"፬",
		"፭",
		"፮",
		"፯",
		"፰",
		"፱"
	],
	tens: [
		"",
		"፲",
		"፳",
		"፴",
		"፵",
		"፶",
		"፷",
		"፸",
		"፹",
		"፺"
	],
	hundred: "፻",
	tenThousand: "፼"
};
function toGeez(input) {
	if (typeof input !== "number" && typeof input !== "string") throw new GeezConverterError("Input must be a number or a string.");
	const num = Number(input);
	if (isNaN(num) || !Number.isInteger(num) || num < 0) throw new GeezConverterError("Input must be a non-negative integer.");
	if (num === 0) return "0";
	function convertBelow100(n) {
		if (n <= 0) return "";
		const tensDigit = Math.floor(n / 10);
		const onesDigit = n % 10;
		return symbols.tens[tensDigit] + symbols.ones[onesDigit];
	}
	__name(convertBelow100, "convertBelow100");
	if (num < 100) return convertBelow100(num);
	if (num === 100) return symbols.hundred;
	if (num < 1e4) {
		const hundreds = Math.floor(num / 100);
		const remainder2 = num % 100;
		return (hundreds > 1 ? convertBelow100(hundreds) : "") + symbols.hundred + convertBelow100(remainder2);
	}
	const tenThousandPart = Math.floor(num / 1e4);
	const remainder = num % 1e4;
	return (tenThousandPart > 1 ? toGeez(tenThousandPart) : "") + symbols.tenThousand + (remainder > 0 ? toGeez(remainder) : "");
}
__name(toGeez, "toGeez");
function toArabic(geezStr) {
	if (typeof geezStr !== "string") throw new GeezConverterError("Input must be a non-empty string.");
	if (geezStr.trim() === "") return 0;
	const reverseMap = {};
	symbols.ones.forEach((char, i) => {
		if (char) reverseMap[char] = i;
	});
	symbols.tens.forEach((char, i) => {
		if (char) reverseMap[char] = i * 10;
	});
	reverseMap[symbols.hundred] = 100;
	reverseMap[symbols.tenThousand] = 1e4;
	let total = 0;
	let currentNumber = 0;
	for (const char of geezStr) {
		const value = reverseMap[char];
		if (value === void 0) throw new GeezConverterError(`Unknown Ge'ez numeral: ${char}`);
		if (value === 100 || value === 1e4) {
			currentNumber = (currentNumber || 1) * value;
			if (value === 1e4) {
				total += currentNumber;
				currentNumber = 0;
			}
		} else currentNumber += value;
	}
	total += currentNumber;
	return total;
}
__name(toArabic, "toArabic");
function printMonthCalendarGrid(ethiopianYear, ethiopianMonth, calendarData, useGeez = false) {
	validateNumericInputs("printMonthCalendarGrid", {
		ethiopianYear,
		ethiopianMonth
	});
	if (ethiopianMonth < 1 || ethiopianMonth > 13) throw new InvalidInputTypeError("printMonthCalendarGrid", "ethiopianMonth", "number between 1 and 13", ethiopianMonth);
	if (!Array.isArray(calendarData) || calendarData.length === 0) {
		console.error("Calendar data is empty or invalid. Cannot print grid.");
		return;
	}
	const daysOfWeek2 = [
		"Mo",
		"Tu",
		"We",
		"Th",
		"Fr",
		"Sa",
		"Su"
	];
	console.log(`
   ${monthNames.amharic[ethiopianMonth - 1]} ${useGeez ? toGeez(ethiopianYear) : ethiopianYear}`);
	console.log(daysOfWeek2.join("  "));
	const firstDayGregorian = calendarData[0].gregorian;
	const weekDay = (new Date(firstDayGregorian.year, firstDayGregorian.month - 1, firstDayGregorian.day).getDay() + 6) % 7;
	let row = Array(weekDay).fill("    ");
	for (const day of calendarData) {
		const ethDay = useGeez ? toGeez(day.ethiopian.day).padStart(2, "፩") : String(day.ethiopian.day).padStart(2, " ");
		const gregDay = String(day.gregorian.day).padStart(2, " ");
		row.push(`${ethDay}/${gregDay}`);
		if (row.length === 7) {
			console.log(row.join(" "));
			row = [];
		}
	}
	if (row.length > 0) console.log(row.join(" ").padEnd(27, " "));
}
__name(printMonthCalendarGrid, "printMonthCalendarGrid");
var _Time = class _Time {
	constructor(hour, minute = 0, period = "day") {
		validateNumericInputs("Time.constructor", {
			hour,
			minute
		});
		if (hour < 1 || hour > 12) throw new InvalidTimeError(`Invalid Ethiopian hour: ${hour}. Must be between 1 and 12.`);
		if (minute < 0 || minute > 59) throw new InvalidTimeError(`Invalid minute: ${minute}. Must be between 0 and 59.`);
		if (period !== "day" && period !== "night") throw new InvalidTimeError(`Invalid period: "${period}". Must be 'day' or 'night'.`);
		this.hour = hour;
		this.minute = minute;
		this.period = period;
	}
	static fromGregorian(hour, minute = 0) {
		validateNumericInputs("Time.fromGregorian", {
			hour,
			minute
		});
		if (hour < 0 || hour > 23) throw new InvalidTimeError(`Invalid Gregorian hour: ${hour}. Must be between 0 and 23.`);
		if (minute < 0 || minute > 59) throw new InvalidTimeError(`Invalid minute: ${minute}. Must be between 0 and 59.`);
		let tempHour = hour - 6;
		if (tempHour < 0) tempHour += 24;
		const period = tempHour < 12 ? "day" : "night";
		let ethHour = tempHour % 12;
		ethHour = ethHour === 0 ? 12 : ethHour;
		return new _Time(ethHour, minute, period);
	}
	toGregorian() {
		let gregHour = this.hour % 12;
		if (this.period === "day") gregHour += 6;
		else gregHour += 18;
		gregHour = gregHour % 24;
		return {
			hour: gregHour,
			minute: this.minute
		};
	}
	static fromString(timeString) {
		if (typeof timeString !== "string" || timeString.trim() === "") throw new InvalidTimeError(`Input must be a non-empty string, but received "${timeString}".`);
		if (!timeString.includes(":")) throw new InvalidTimeError(`Invalid time string format: "${timeString}". Time must include a colon ':' separator.`);
		const parseNumber = __name((str) => {
			const arabicNum = parseInt(str, 10);
			if (!isNaN(arabicNum)) return arabicNum;
			try {
				return toArabic(str);
			} catch (e) {
				return NaN;
			}
		}, "parseNumber");
		const parts = timeString.split(/[:\s]+/).filter((p) => p);
		if (parts.length < 2) throw new InvalidTimeError(`Invalid time string format: "${timeString}".`);
		const hour = parseNumber(parts[0]);
		const minute = parseNumber(parts[1]);
		if (isNaN(hour) || isNaN(minute)) throw new InvalidTimeError(`Invalid number in time string: "${timeString}"`);
		let period = "day";
		if (parts.length > 2) {
			const periodStr = parts[2].toLowerCase();
			if (periodStr === "night" || periodStr === "ማታ") period = "night";
		}
		return new _Time(hour, minute, period);
	}
	add(duration) {
		if (typeof duration !== "object" || duration === null) throw new InvalidTimeError("Duration must be an object.");
		const { hours = 0, minutes = 0 } = duration;
		validateNumericInputs("Time.add", {
			hours,
			minutes
		});
		const greg = this.toGregorian();
		let totalMinutes = greg.hour * 60 + greg.minute + hours * 60 + minutes;
		totalMinutes = (totalMinutes % 1440 + 1440) % 1440;
		const newHour = Math.floor(totalMinutes / 60);
		const newMinute = totalMinutes % 60;
		return _Time.fromGregorian(newHour, newMinute);
	}
	subtract(duration) {
		if (typeof duration !== "object" || duration === null) throw new InvalidTimeError("Duration must be an object.");
		const { hours = 0, minutes = 0 } = duration;
		return this.add({
			hours: -hours,
			minutes: -minutes
		});
	}
	diff(otherTime) {
		if (!(otherTime instanceof _Time)) throw new InvalidTimeError("Can only compare with another Time instance.");
		const t1 = this.toGregorian();
		const t2 = otherTime.toGregorian();
		const totalMinutes1 = t1.hour * 60 + t1.minute;
		const totalMinutes2 = t2.hour * 60 + t2.minute;
		let diff = Math.abs(totalMinutes1 - totalMinutes2);
		if (diff > 720) diff = 1440 - diff;
		return {
			hours: Math.floor(diff / 60),
			minutes: diff % 60
		};
	}
	format(options = {}) {
		const defaultLang = options.useGeez === false ? "english" : "amharic";
		const { lang = defaultLang, useGeez = true, showPeriodLabel = true, zeroAsDash = true } = options;
		const hourStr = __name((num) => {
			if (useGeez) return toGeez(num);
			return num.toString().padStart(2, "0");
		}, "formatNum")(this.hour);
		let minuteStr;
		if (zeroAsDash && this.minute === 0) minuteStr = "_";
		else minuteStr = useGeez ? toGeez(this.minute) : this.minute.toString().padStart(2, "0");
		let periodLabel = "";
		if (showPeriodLabel) {
			if (lang === "english") periodLabel = this.period;
			else periodLabel = {
				day: "ጠዋት",
				night: "ማታ"
			}[this.period];
		}
		const label = periodLabel ? ` ${periodLabel}` : "";
		return `${hourStr}:${minuteStr}${label}`;
	}
};
__name(_Time, "Time");
var Time = _Time;
function addDays(ethiopian, days) {
	validateEthiopianDateObject(ethiopian, "addDays", "ethiopian");
	validateNumericInputs("addDays", { days });
	let { year, month, day } = ethiopian;
	day += days;
	while (day > getEthiopianDaysInMonth(year, month)) {
		day -= getEthiopianDaysInMonth(year, month);
		month += 1;
		if (month > 13) {
			month = 1;
			year += 1;
		}
	}
	while (day <= 0) {
		month -= 1;
		if (month < 1) {
			month = 13;
			year -= 1;
		}
		day += getEthiopianDaysInMonth(year, month);
	}
	return {
		year,
		month,
		day
	};
}
__name(addDays, "addDays");
function addMonths(ethiopian, months) {
	validateEthiopianDateObject(ethiopian, "addMonths", "ethiopian");
	validateNumericInputs("addMonths", { months });
	let { year, month, day } = ethiopian;
	let totalMonths = month + months;
	year += Math.floor((totalMonths - 1) / 13);
	month = ((totalMonths - 1) % 13 + 13) % 13 + 1;
	const daysInTargetMonth = getEthiopianDaysInMonth(year, month);
	if (day > daysInTargetMonth) day = daysInTargetMonth;
	return {
		year,
		month,
		day
	};
}
__name(addMonths, "addMonths");
function addYears(ethiopian, years) {
	validateEthiopianDateObject(ethiopian, "addYears", "ethiopian");
	validateNumericInputs("addYears", { years });
	let { year, month, day } = ethiopian;
	year += years;
	if (month === 13 && day === 6 && !isEthiopianLeapYear(year)) day = 5;
	return {
		year,
		month,
		day
	};
}
__name(addYears, "addYears");
function diffInDays(a, b) {
	validateEthiopianDateObject(a, "diffInDays", "a");
	validateEthiopianDateObject(b, "diffInDays", "b");
	const totalDays = __name((eth) => {
		let days = 0;
		for (let y = 1; y < eth.year; y++) days += isEthiopianLeapYear(y) ? 366 : 365;
		for (let m = 1; m < eth.month; m++) days += getEthiopianDaysInMonth(eth.year, m);
		days += eth.day;
		return days;
	}, "totalDays");
	return totalDays(a) - totalDays(b);
}
__name(diffInDays, "diffInDays");
function diffInMonths(a, b) {
	validateEthiopianDateObject(a, "diffInMonths", "a");
	validateEthiopianDateObject(b, "diffInMonths", "b");
	let diff = a.year * 13 + (a.month - 1) - (b.year * 13 + (b.month - 1));
	if (a.day < b.day) diff -= 1;
	return diff;
}
__name(diffInMonths, "diffInMonths");
function diffInYears(a, b) {
	validateEthiopianDateObject(a, "diffInYears", "a");
	validateEthiopianDateObject(b, "diffInYears", "b");
	const isAfter = a.year > b.year || a.year === b.year && a.month > b.month || a.year === b.year && a.month === b.month && a.day >= b.day;
	const [later, earlier] = isAfter ? [a, b] : [b, a];
	let diff = later.year - earlier.year;
	if (later.month < earlier.month || later.month === earlier.month && later.day < earlier.day) diff--;
	const finalDiff = isAfter ? diff : -diff;
	if (finalDiff === 0) return 0;
	return finalDiff;
}
__name(diffInYears, "diffInYears");
function diffBreakdown(a, b, options = {}) {
	validateEthiopianDateObject(a, "diffBreakdown", "a");
	validateEthiopianDateObject(b, "diffBreakdown", "b");
	const { units = [
		"years",
		"months",
		"days"
	] } = options;
	const totalDaysDiff = diffInDays(a, b);
	const sign = totalDaysDiff === 0 ? 1 : totalDaysDiff > 0 ? 1 : -1;
	const later = sign >= 0 ? a : b;
	let cursor = { ...sign >= 0 ? b : a };
	const result = {
		sign,
		totalDays: Math.abs(totalDaysDiff)
	};
	if (units.includes("years")) {
		let years = 0;
		while (true) {
			const next = addYears(cursor, 1);
			if (diffInDays(later, next) >= 0) {
				years += 1;
				cursor = next;
			} else break;
		}
		result.years = years;
	}
	if (units.includes("months")) {
		let months = 0;
		while (true) {
			const next = addMonths(cursor, 1);
			if (diffInDays(later, next) >= 0) {
				months += 1;
				cursor = next;
			} else break;
		}
		result.months = months;
	}
	if (units.includes("days")) result.days = Math.abs(diffInDays(later, cursor));
	return result;
}
__name(diffBreakdown, "diffBreakdown");
function getBahireHasab(ethiopianYear, options = {}) {
	validateNumericInputs("getBahireHasab", { ethiopianYear });
	const { lang = "amharic" } = options;
	const base = _calculateBahireHasabBase(ethiopianYear);
	const evangelistRemainder = base.ameteAlem % 4;
	const evangelistName = evangelistNames[lang]?.[evangelistRemainder] || evangelistNames.english[evangelistRemainder];
	const tinteQemer = (base.ameteAlem + base.meteneRabiet) % 7;
	const weekdayIndex = (tinteQemer + 1) % 7;
	const newYearWeekday = daysOfWeek[lang]?.[weekdayIndex] || daysOfWeek.english[weekdayIndex];
	const movableFeasts = {};
	const tewsakToKeyMap = Object.entries(keyToTewsakMap).reduce((acc, [key, val]) => {
		acc[val] = key;
		return acc;
	}, {});
	Object.keys(movableHolidayTewsak).forEach((tewsakKey) => {
		const holidayKey = tewsakToKeyMap[tewsakKey];
		if (holidayKey) {
			const date = addDays(base.ninevehDate, movableHolidayTewsak[tewsakKey]);
			const info = holidayInfo[holidayKey];
			const rules = movableHolidays[holidayKey];
			movableFeasts[holidayKey] = {
				key: holidayKey,
				tags: rules.tags,
				movable: true,
				name: info?.name?.[lang] || info?.name?.english,
				description: info?.description?.[lang] || info?.description?.english,
				ethiopian: date,
				gregorian: toGC(date.year, date.month, date.day)
			};
		}
	});
	return {
		ameteAlem: base.ameteAlem,
		meteneRabiet: base.meteneRabiet,
		evangelist: {
			name: evangelistName,
			remainder: evangelistRemainder
		},
		newYear: {
			dayName: newYearWeekday,
			tinteQemer
		},
		medeb: base.medeb,
		wenber: base.wenber,
		abektie: base.abektie,
		metqi: base.metqi,
		bealeMetqi: {
			date: base.bealeMetqiDate,
			weekday: base.bealeMetqiWeekday
		},
		mebajaHamer: base.mebajaHamer,
		nineveh: base.ninevehDate,
		movableFeasts
	};
}
__name(getBahireHasab, "getBahireHasab");
function getMovableHoliday(holidayKey, ethiopianYear) {
	validateNumericInputs("getMovableHoliday", { ethiopianYear });
	const tewsak = movableHolidayTewsak[holidayKey];
	if (tewsak === void 0) throw new UnknownHolidayError(holidayKey);
	const { ninevehDate } = _calculateBahireHasabBase(ethiopianYear);
	return addDays(ninevehDate, tewsak);
}
__name(getMovableHoliday, "getMovableHoliday");
function _calculateBahireHasabBase(ethiopianYear) {
	const ameteAlem = 5500 + ethiopianYear;
	const meteneRabiet = Math.floor(ameteAlem / 4);
	const medeb = ameteAlem % 19;
	const wenber = medeb === 0 ? 18 : medeb - 1;
	const abektie = wenber * 11 % 30;
	const rawMetqi = wenber * 19 % 30;
	const metqi = rawMetqi === 0 ? 30 : rawMetqi;
	const bealeMetqiMonth = metqi > 14 ? 1 : 2;
	const bealeMetqiDay = metqi;
	const bealeMetqiDate = {
		year: ethiopianYear,
		month: bealeMetqiMonth,
		day: bealeMetqiDay
	};
	const bealeMetqiWeekday = daysOfWeek.english[getWeekday(bealeMetqiDate)];
	const mebajaHamerSum = bealeMetqiDay + tewsakMap[bealeMetqiWeekday];
	const mebajaHamer = mebajaHamerSum > 30 ? mebajaHamerSum % 30 : mebajaHamerSum;
	let ninevehMonth = metqi > 14 ? 5 : 6;
	if (mebajaHamerSum > 30) ninevehMonth++;
	return {
		ameteAlem,
		meteneRabiet,
		medeb,
		wenber,
		abektie,
		metqi,
		bealeMetqiDate,
		bealeMetqiWeekday,
		mebajaHamer,
		ninevehDate: {
			year: ethiopianYear,
			month: ninevehMonth,
			day: mebajaHamer
		}
	};
}
__name(_calculateBahireHasabBase, "_calculateBahireHasabBase");
var fixedHolidays = {
	enkutatash: {
		month: 1,
		day: 1,
		tags: [HolidayTags.PUBLIC, HolidayTags.CULTURAL]
	},
	meskel: {
		month: 1,
		day: 17,
		tags: [
			HolidayTags.PUBLIC,
			HolidayTags.RELIGIOUS,
			HolidayTags.CHRISTIAN
		]
	},
	beherbehereseb: {
		month: 3,
		day: 29,
		tags: [HolidayTags.PUBLIC, HolidayTags.STATE]
	},
	gena: {
		month: 4,
		day: 29,
		tags: [
			HolidayTags.PUBLIC,
			HolidayTags.RELIGIOUS,
			HolidayTags.CHRISTIAN
		]
	},
	timket: {
		month: 5,
		day: 11,
		tags: [
			HolidayTags.PUBLIC,
			HolidayTags.RELIGIOUS,
			HolidayTags.CHRISTIAN
		]
	},
	martyrsDay: {
		month: 6,
		day: 12,
		tags: [HolidayTags.PUBLIC, HolidayTags.STATE]
	},
	adwa: {
		month: 6,
		day: 23,
		tags: [HolidayTags.PUBLIC, HolidayTags.STATE]
	},
	labour: {
		month: 8,
		day: 23,
		tags: [HolidayTags.PUBLIC, HolidayTags.STATE]
	},
	patriots: {
		month: 8,
		day: 27,
		tags: [HolidayTags.PUBLIC, HolidayTags.STATE]
	}
};
function findAllIslamicOccurrences(ethiopianYear, hijriMonth, hijriDay) {
	const startGregorianYear = toGC(ethiopianYear, 1, 1).year;
	const endGregorianYear = toGC(ethiopianYear, 13, 5).year;
	const occurrences = [];
	const checkGregorianYear = __name((gYear) => {
		const hijriYearAtStart = getHijriYear(new Date(gYear, 0, 1));
		[hijriYearAtStart, hijriYearAtStart + 1].forEach((hYear) => {
			const gregorianDate = hijriToGregorian(hYear, hijriMonth, hijriDay, gYear);
			if (gregorianDate && gregorianDate.getFullYear() === gYear) {
				const ecDate = toEC(gregorianDate.getFullYear(), gregorianDate.getMonth() + 1, gregorianDate.getDate());
				if (ecDate.year === ethiopianYear) occurrences.push({
					gregorian: {
						year: gregorianDate.getFullYear(),
						month: gregorianDate.getMonth() + 1,
						day: gregorianDate.getDate()
					},
					ethiopian: ecDate
				});
			}
		});
	}, "checkGregorianYear");
	checkGregorianYear(startGregorianYear);
	if (startGregorianYear !== endGregorianYear) checkGregorianYear(endGregorianYear);
	return Array.from(new Map(occurrences.map((item) => [JSON.stringify(item.ethiopian), item])).values());
}
__name(findAllIslamicOccurrences, "findAllIslamicOccurrences");
function findHijriMonthRanges(ethiopianYear, hijriMonth) {
	const startGregorianYear = toGC(ethiopianYear, 1, 1).year;
	const endGregorianYear = toGC(ethiopianYear, 13, 5).year;
	const ranges = [];
	const findRangeInGregorianYear = __name((gYear) => {
		const hijriYearAtStart = getHijriYear(new Date(gYear, 0, 1));
		const hijriYearsToCheck = [
			hijriYearAtStart - 1,
			hijriYearAtStart,
			hijriYearAtStart + 1
		];
		for (const hYear of hijriYearsToCheck) {
			const startDateGregorian = hijriToGregorian(hYear, hijriMonth, 1, gYear);
			if (!startDateGregorian) continue;
			const nextMonth = hijriMonth === 12 ? 1 : hijriMonth + 1;
			const nextYear = hijriMonth === 12 ? hYear + 1 : hYear;
			let endDateGregorian;
			const endDateCandidate = hijriToGregorian(nextYear, nextMonth, 1, gYear) || hijriToGregorian(nextYear, nextMonth, 1, gYear + 1);
			if (endDateCandidate) endDateGregorian = /* @__PURE__ */ new Date(endDateCandidate.getTime() - 864e5);
			else continue;
			const startEC = toEC(startDateGregorian.getFullYear(), startDateGregorian.getMonth() + 1, startDateGregorian.getDate());
			const endEC = toEC(endDateGregorian.getFullYear(), endDateGregorian.getMonth() + 1, endDateGregorian.getDate());
			if (startEC.year === ethiopianYear || endEC.year === ethiopianYear) ranges.push({
				start: startEC,
				end: endEC
			});
		}
	}, "findRangeInGregorianYear");
	findRangeInGregorianYear(startGregorianYear);
	if (startGregorianYear !== endGregorianYear) findRangeInGregorianYear(endGregorianYear);
	return Array.from(new Map(ranges.map((item) => [`${item.start.year}/${item.start.month}/${item.start.day}`, item])).values());
}
__name(findHijriMonthRanges, "findHijriMonthRanges");
var getAllMoulidDates = __name((year) => findAllIslamicOccurrences(year, 3, 12), "getAllMoulidDates");
var getAllEidFitrDates = __name((year) => findAllIslamicOccurrences(year, 10, 1), "getAllEidFitrDates");
var getAllEidAdhaDates = __name((year) => findAllIslamicOccurrences(year, 12, 10), "getAllEidAdhaDates");
function getHoliday(holidayKey, ethYear, options = {}) {
	validateNumericInputs("getHoliday", { ethYear });
	const { lang = "amharic" } = options;
	const info = holidayInfo[holidayKey];
	if (!info) return null;
	const name = info?.name?.[lang] || info?.name?.english;
	const description = info?.description?.[lang] || info?.description?.english;
	if (fixedHolidays[holidayKey]) {
		const rules = fixedHolidays[holidayKey];
		return {
			key: holidayKey,
			tags: rules.tags,
			movable: false,
			name,
			description,
			ethiopian: {
				year: ethYear,
				month: rules.month,
				day: rules.day
			}
		};
	}
	const tewsakKey = keyToTewsakMap[holidayKey];
	if (tewsakKey) {
		const date = getMovableHoliday(tewsakKey, ethYear);
		return {
			key: holidayKey,
			tags: movableHolidays[holidayKey].tags,
			movable: true,
			name,
			description,
			ethiopian: date,
			gregorian: toGC(date.year, date.month, date.day)
		};
	}
	let muslimDateData;
	if (holidayKey === "eidFitr") muslimDateData = getAllEidFitrDates(ethYear)[0];
	else if (holidayKey === "eidAdha") muslimDateData = getAllEidAdhaDates(ethYear)[0];
	else if (holidayKey === "moulid") muslimDateData = getAllMoulidDates(ethYear)[0];
	if (muslimDateData) return {
		key: holidayKey,
		tags: movableHolidays[holidayKey].tags,
		movable: true,
		name,
		description,
		ethiopian: muslimDateData.ethiopian,
		gregorian: muslimDateData.gregorian
	};
	return null;
}
__name(getHoliday, "getHoliday");
function getHolidaysInMonth(ethYear, ethMonth, options = {}) {
	validateNumericInputs("getHolidaysInMonth", {
		ethYear,
		ethMonth
	});
	if (ethMonth < 1 || ethMonth > 13) throw new InvalidInputTypeError("getHolidaysInMonth", "ethMonth", "number between 1 and 13", ethMonth);
	const { lang = "amharic", filter = null } = options;
	const allHolidaysForMonth = [];
	Object.keys(holidayInfo).forEach((key) => {
		const holiday = getHoliday(key, ethYear, { lang });
		if (holiday && holiday.ethiopian.month === ethMonth) allHolidaysForMonth.push(holiday);
	});
	[
		...getAllMoulidDates(ethYear).map((d) => ({
			...d,
			key: "moulid"
		})),
		...getAllEidFitrDates(ethYear).map((d) => ({
			...d,
			key: "eidFitr"
		})),
		...getAllEidAdhaDates(ethYear).map((d) => ({
			...d,
			key: "eidAdha"
		}))
	].forEach((data) => {
		if (data.ethiopian.month === ethMonth) {
			const info = holidayInfo[data.key];
			const holidayObj = {
				key: data.key,
				tags: movableHolidays[data.key].tags,
				movable: true,
				name: info?.name?.[lang] || info?.name?.english,
				description: info?.description?.[lang] || info?.description?.english,
				ethiopian: data.ethiopian,
				gregorian: data.gregorian
			};
			if (!allHolidaysForMonth.some((h) => JSON.stringify(h.ethiopian) === JSON.stringify(holidayObj.ethiopian))) allHolidaysForMonth.push(holidayObj);
		}
	});
	const filterTags = filter ? Array.isArray(filter) ? filter : [filter] : null;
	const finalHolidays = filterTags ? allHolidaysForMonth.filter((holiday) => holiday.tags.some((tag) => filterTags.includes(tag))) : allHolidaysForMonth;
	finalHolidays.sort((a, b) => a.ethiopian.day - b.ethiopian.day);
	return finalHolidays;
}
__name(getHolidaysInMonth, "getHolidaysInMonth");
function getHolidaysForYear(ethYear, options = {}) {
	validateNumericInputs("getHolidaysForYear", { ethYear });
	const { lang = "amharic", filter = null } = options;
	const allHolidaysForYear = [];
	Object.keys(fixedHolidays).concat(Object.keys(keyToTewsakMap)).forEach((key) => {
		const holiday = getHoliday(key, ethYear, { lang });
		if (holiday) allHolidaysForYear.push(holiday);
	});
	const addMuslimHolidays = __name((key, dateArray) => {
		dateArray.forEach((data) => {
			const info = holidayInfo[key];
			allHolidaysForYear.push({
				key,
				tags: movableHolidays[key].tags,
				movable: true,
				name: info?.name?.[lang] || info?.name?.english,
				description: info?.description?.[lang] || info?.description?.english,
				ethiopian: data.ethiopian,
				gregorian: data.gregorian
			});
		});
	}, "addMuslimHolidays");
	addMuslimHolidays("moulid", getAllMoulidDates(ethYear));
	addMuslimHolidays("eidFitr", getAllEidFitrDates(ethYear));
	addMuslimHolidays("eidAdha", getAllEidAdhaDates(ethYear));
	const filterTags = filter ? Array.isArray(filter) ? filter : [filter] : null;
	const finalHolidays = filterTags ? allHolidaysForYear.filter((holiday) => holiday.tags.some((tag) => filterTags.includes(tag))) : allHolidaysForYear;
	finalHolidays.sort((a, b) => {
		if (a.ethiopian.month !== b.ethiopian.month) return a.ethiopian.month - b.ethiopian.month;
		return a.ethiopian.day - b.ethiopian.day;
	});
	return finalHolidays;
}
__name(getHolidaysForYear, "getHolidaysForYear");
var nigs_default = {
	"1": [
		{
			id: "ledeta_mariam",
			name: {
				english: "Ldata Mariam, The nativity of Our Holy Mother Virgin Mariam",
				amharic: "ልደታ ማርያም"
			},
			description: {
				english: "Commemoration of the birth of St. Mary.",
				amharic: "የቅድስት ድንግል ማርያም ልደት መታሰቢያ።"
			},
			major: true,
			negs: [9]
		},
		{
			id: "archangel_raguel",
			name: {
				english: "Archangel Raguel",
				amharic: "ራጉኤል"
			},
			description: {
				english: "Commemoration of Archangel Raguel.",
				amharic: "የመላኩ ራጉኤል መታሰቢያ።"
			},
			major: true,
			negs: []
		},
		{
			id: "bartholomew_the_apostle",
			name: {
				english: "Bartholomew the Apostle",
				amharic: "ሐዋርያው በርተሎሜዎስ"
			},
			description: {
				english: "Commemoration of Bartholomew the Apostle.",
				amharic: "የሐዋርያው በርተሎሜዎስ መታሰቢያ።"
			},
			major: true,
			negs: []
		},
		{
			id: "prophet_elijah_ginbot",
			name: {
				english: "Prophet Elijah",
				amharic: "ነብዩ ኤልያስ"
			},
			description: {
				english: "Commemoration of Prophet Elijah.",
				amharic: "የነብዩ ኤልያስ መታሰቢያ።"
			},
			major: true,
			negs: [4]
		},
		{
			id: "kidus_yohannes",
			name: {
				english: "Kidus Yohannes",
				amharic: "ቅዱስ ዮሐንስ"
			},
			description: {
				english: "Commemoration of Kidus Yohannes.",
				amharic: "የቅዱስ ዮሐንስ መታሰቢያ።"
			},
			major: false,
			negs: [1]
		}
	],
	"2": [
		{
			id: "abba_guba",
			name: {
				english: "Abba Guba, one of the Nine Saints",
				amharic: "አባ ጉባ"
			},
			description: {
				english: "Commemoration of Abba Guba, one of the Nine Saints.",
				amharic: "ከዘጠኙ ቅዱሳን አንዱ የአባ ጉባ መታሰቢያ።"
			},
			major: true,
			negs: []
		},
		{
			id: "thaddeus_the_apostle_major",
			name: {
				english: "Thaddeus the Apostle",
				amharic: "ሐዋርያው ታድዮስ"
			},
			description: {
				english: "Commemoration of Thaddeus the Apostle.",
				amharic: "የሐዋርያው ታድዮስ መታሰቢያ።"
			},
			major: true,
			negs: [11]
		},
		{
			id: "thaddeus_apostle_minor",
			name: {
				english: "Thaddeus the Apostle",
				amharic: "ሐዋርያው ታድዮስ"
			},
			description: {
				english: "Commemoration of Thaddeus the Apostle.",
				amharic: "የሐዋርያው ታድዮስ መታሰቢያ።"
			},
			major: false,
			negs: [13]
		},
		{
			id: "st_john_the_baptist_martyrdom",
			name: {
				english: "The Martyrdom (Beheading) of St. John the Baptist",
				amharic: "የቅዱስ ዮሐንስ መጥምቅ አንገት መቁረጥ"
			},
			description: {
				english: "Commemoration of the Martyrdom (Beheading) of St. John the Baptist.",
				amharic: "የቅዱስ ዮሐንስ መጥምቅ አንገት መቁረጥ መታሰቢያ።"
			},
			major: false,
			negs: [1]
		}
	],
	"3": [
		{
			id: "beata",
			name: {
				english: "Beata: The Entrance of the three years old Virgin Mariam into the Temple",
				amharic: "በአታለማርያም"
			},
			description: {
				english: "Commemoration of St. Mary's entrance into the Temple.",
				amharic: "የቅድስት ድንግል ማርያም ወደ ቤተመቅደስ መግባት መታሰቢያ።"
			},
			major: true,
			negs: [4]
		},
		{
			id: "abune_zena_markos",
			name: {
				english: "Abune Zena Markos",
				amharic: "አቡነ ዜና ማርቆስ"
			},
			description: {
				english: "Commemoration of Abune Zena Markos.",
				amharic: "የአቡነ ዜና ማርቆስ መታሰቢያ።"
			},
			major: true,
			negs: []
		},
		{
			id: "archangel_phanuel",
			name: {
				english: "Archangel Phanuel",
				amharic: "ቅዱስ ፋኑኤል"
			},
			description: {
				english: "Commemoration of Archangel Phanuel.",
				amharic: "የመላኩ ፋኑኤል መታሰቢያ።"
			},
			major: true,
			negs: [13]
		},
		{
			id: "saint_neakuto_leab",
			name: {
				english: "Saint Neakuto Leab",
				amharic: "ቅዱስ ነአኩቶ ለአብ"
			},
			description: {
				english: "Commemoration of Saint Neakuto Leab.",
				amharic: "የቅዱስ ነአኩቶ ለአብ መታሰቢያ።"
			},
			major: true,
			negs: []
		}
	],
	"4": [{
		id: "johannis_welde_negedguad",
		name: {
			english: "John the son of the Thunder (Yohannis Welde Negedguad)",
			amharic: "ዮሐንስ ወልደ ነጎድጓድ"
		},
		description: {
			english: "Commemoration of John the son of the Thunder.",
			amharic: "የዮሐንስ ወልደ ነጎድጓድ መታሰቢያ።"
		},
		major: true,
		negs: [5]
	}, {
		id: "andrew_the_apostle",
		name: {
			english: "Andrew the Apostle",
			amharic: "ሐዋርያው እንድርያስ"
		},
		description: {
			english: "Commemoration of Andrew the Apostle.",
			amharic: "የሐዋርያው እንድርያስ መታሰቢያ።"
		},
		major: true,
		negs: [4]
	}],
	"5": [
		{
			id: "petros_we_paulos",
			name: {
				english: "Petros we Paulos (Peter and Paul)",
				amharic: "ጴጥሮስወ ጳውሎስ"
			},
			description: {
				english: "Commemoration of Saints Peter and Paul.",
				amharic: "የቅዱሳን ጴጥሮስና ጳውሎስ መታሰቢያ።"
			},
			major: true,
			negs: [11]
		},
		{
			id: "abuna_gebre_menfes_kidus",
			name: {
				english: "Abuna Gebre Menfes Kidus",
				amharic: "ገብረ መንፈስ ቅዱስ"
			},
			description: {
				english: "Commemoration of Abuna Gebre Menfes Kidus.",
				amharic: "የአቡነ ገብረ መንፈስ ቅዱስ መታሰቢያ።"
			},
			major: true,
			negs: [2]
		},
		{
			id: "abune_arone",
			name: {
				english: "Abune Arone",
				amharic: "አቡነ አሮን"
			},
			description: {
				english: "Commemoration of Abune Arone.",
				amharic: "የአቡነ አሮን መታሰቢያ።"
			},
			major: true,
			negs: []
		}
	],
	"6": [
		{
			id: "iyyasu",
			name: {
				english: "Iyyasus",
				amharic: "ኢየሱስ"
			},
			description: {
				english: "Commemoration of Iyyasus.",
				amharic: "የኢየሱስ መታሰቢያ።"
			},
			major: true,
			negs: [5]
		},
		{
			id: "dabra_quesqam_mariam",
			name: {
				english: "Dabra Quesqam Mariam",
				amharic: "ቁስቋም ማርያም"
			},
			description: {
				english: "Commemoration of Dabra Quesqam Mariam.",
				amharic: "የቁስቋም ማርያም መታሰቢያ።"
			},
			major: true,
			negs: [3]
		},
		{
			id: "saint_arsema",
			name: {
				english: "Saint Arsema",
				amharic: "አርሴማ"
			},
			description: {
				english: "Commemoration of Saint Arsema.",
				amharic: "የቅድስት አርሴማ መታሰቢያ።"
			},
			major: true,
			negs: [4]
		}
	],
	"7": [{
		id: "holy_trinity",
		name: {
			english: "Holy Trinity",
			amharic: "አጋዕዝተ አለም ስላሴ"
		},
		description: {
			english: "Commemoration of the Holy Trinity.",
			amharic: "የአጋዕዝተ ዓለም ስላሴ መታሰቢያ።"
		},
		major: true,
		negs: [5]
	}],
	"8": [
		{
			id: "cherubim",
			name: {
				english: "Cherubim (Four Living Creatures)",
				amharic: "ኪሩቤል አርባእቱ እንስሳ"
			},
			description: {
				english: "Commemoration of the Cherubim, the four living creatures.",
				amharic: "የኪሩቤል አርባእቱ እንስሳ መታሰቢያ።"
			},
			major: true,
			negs: [3]
		},
		{
			id: "saint_matthias_apostle",
			name: {
				english: "Saint Matthias the Apostle",
				amharic: "ሐዋርያው ማትያስ"
			},
			description: {
				english: "Commemoration of Saint Matthias the Apostle.",
				amharic: "የሐዋርያው ማትያስ መታሰቢያ።"
			},
			major: true,
			negs: [7]
		},
		{
			id: "abune_kiros",
			name: {
				english: "Abune Kiros",
				amharic: "አቡነ ኪሮስ"
			},
			description: {
				english: "Commemoration of Abune Kiros.",
				amharic: "የአቡነ ኪሮስ መታሰቢያ።"
			},
			major: true,
			negs: [3]
		},
		{
			id: "abba_banuda",
			name: {
				english: "Abba Banuda",
				amharic: "አባ ባኑዳ"
			},
			description: {
				english: "Commemoration of Abba Banuda.",
				amharic: "የአባ ባኑዳ መታሰቢያ።"
			},
			major: false,
			negs: []
		}
	],
	"9": [
		{
			id: "saint_thomas_apostle",
			name: {
				english: "Saint Thomas the Apostle",
				amharic: "ሐዋርያው ቶማስ"
			},
			description: {
				english: "Commemoration of Saint Thomas the Apostle.",
				amharic: "የሐዋርያው ቶማስ መታሰቢያ።"
			},
			major: true,
			negs: [2]
		},
		{
			id: "abune_isitinifase_kirisitosi",
			name: {
				english: "Abune Isitinifase Kirisitosi",
				amharic: "አቡነ እስትንፋሰ ክርስቶስ"
			},
			description: {
				english: "Commemoration of Abune Isitinifase Kirisitosi.",
				amharic: "የአቡነ እስትንፋሰ ክርስቶስ መታሰቢያ።"
			},
			major: true,
			negs: []
		},
		{
			id: "three_eighteen_holy_fathers_nice",
			name: {
				english: "The 318 holy fathers assembled in the city of Nice",
				amharic: "ሰልስቱ ምዕት"
			},
			description: {
				english: "Commemoration of the 318 holy fathers assembled in the city of Nice.",
				amharic: "በኒቂያ ከተማ የተሰበሰቡት 318 ቅዱሳን አባቶች መታሰቢያ።"
			},
			major: true,
			negs: []
		}
	],
	"10": [
		{
			id: "holy_cross",
			name: {
				english: "Holy Cross (Masqal)",
				amharic: "መስቀለ ክርስቶስ"
			},
			description: {
				english: "Commemoration of the Holy Cross (Masqal)/the finding of true cross.",
				amharic: "የመስቀለ ክርስቶስ መታሰቢያ።"
			},
			major: true,
			negs: [7]
		},
		{
			id: "tsedeniya_mariyami",
			name: {
				english: "Ts'edeniya Mariyami",
				amharic: "ፀደንያ ማርያም"
			},
			description: {
				english: "Commemoration of Ts'edeniya Mariyami.",
				amharic: "የፀደንያ ማርያም መታሰቢያ።"
			},
			major: true,
			negs: [1]
		},
		{
			id: "simon_the_zealot",
			name: {
				english: "Simon the Zealot",
				amharic: "ስምኦን ቀኖናዊ ሐዋርያ"
			},
			description: {
				english: "Commemoration of Simon the Zealot.",
				amharic: "የስምኦን ቀኖናዊ ሐዋርያ መታሰቢያ።"
			},
			major: true,
			negs: [11]
		}
	],
	"11": [
		{
			id: "saint_hanna",
			name: {
				english: "Saint Hanna, the mother of our holy Mother",
				amharic: "ሐና"
			},
			description: {
				english: "Commemoration of Saint Hanna, the mother of Our Holy Mother.",
				amharic: "የቅድስት ሐና (የእመቤታችን እናት) መታሰቢያ።"
			},
			major: true,
			negs: [11]
		},
		{
			id: "saint_joachim",
			name: {
				english: "Saint Joachim, the father of our holy Mother",
				amharic: "ኢያቄም"
			},
			description: {
				english: "Commemoration of Saint Joachim, the father of Our Holy Mother.",
				amharic: "የቅዱስ ኢያቄም (የእመቤታችን አባት) መታሰቢያ።"
			},
			major: false,
			negs: []
		},
		{
			id: "saint_yared",
			name: {
				english: "Saint Yared",
				amharic: "ቅዱስ ያሬድ"
			},
			description: {
				english: "Commemoration of Saint Yared.",
				amharic: "የቅዱስ ያሬድ መታሰቢያ።"
			},
			major: true,
			negs: [9]
		},
		{
			id: "abune_hara",
			name: {
				english: "Abune Hara",
				amharic: "አቡነ ሐራ"
			},
			description: {
				english: "Commemoration of Abune Hara.",
				amharic: "የአቡነ ሐራ መታሰቢያ።"
			},
			major: false,
			negs: []
		}
	],
	"12": [
		{
			id: "archangel_michael",
			name: {
				english: "Archangel Michael",
				amharic: "ቅዱስ ሚካኤል"
			},
			description: {
				english: "Commemoration of Archangel Michael.",
				amharic: "የቅዱስ ሚካኤል መታሰቢያ።"
			},
			major: true,
			negs: [3, 12]
		},
		{
			id: "matthew_apostle",
			name: {
				english: "Matthew the Apostle",
				amharic: "ሐዋርያ ማቴዎስ"
			},
			description: {
				english: "Commemoration of Matthew the Apostle.",
				amharic: "የሐዋርያ ማቴዎስ መታሰቢያ።"
			},
			major: true,
			negs: []
		},
		{
			id: "abba_samuel_waldeba",
			name: {
				english: "Abba Samuel from Waldeba",
				amharic: "አባ ሳሙኤል"
			},
			description: {
				english: "Commemoration of Abba Samuel from Waldeba.",
				amharic: "ከዋልድባ የአባ ሳሙኤል መታሰቢያ።"
			},
			major: true,
			negs: [4]
		}
	],
	"13": [
		{
			id: "god_the_father",
			name: {
				english: "Egziabher Abe (God the Father)",
				amharic: "እግዚአብሔር አብ"
			},
			description: {
				english: "Commemoration of God the Father.",
				amharic: "የእግዚአብሔር አብ መታሰቢያ።"
			},
			major: true,
			negs: [3]
		},
		{
			id: "archangel_raphael",
			name: {
				english: "Archangel Raphael",
				amharic: "ቅዱስ ሩፋኤል"
			},
			description: {
				english: "Commemoration of Archangel Raphael.",
				amharic: "የቅዱስ ሩፋኤል መታሰቢያ።"
			},
			major: true,
			negs: [4]
		},
		{
			id: "saint_abba_zara_buruk",
			name: {
				english: "Saint Abba Zar'a-Buruk",
				amharic: "አቡነ ዘርአ ብሩክ"
			},
			description: {
				english: "Commemoration of Saint Abba Zar'a-Buruk-departed from this world.",
				amharic: "የቅዱስ አባ ዘርአ ብሩክ እረፍታቸው መታሰቢያ።"
			},
			major: true,
			negs: [5]
		}
	],
	"14": [{
		id: "abuna_aragwi",
		name: {
			english: "Abuna Aragwi-one of the Nine Saints",
			amharic: "አቡነ አረጋዊ "
		},
		description: {
			english: "Commemoration of Abuna Aragwi, one of the Nine Saints",
			amharic: "ከዘጠኙ ቅዱሳን አንዱ የአቡነ አረጋዊ መታሰቢያ።"
		},
		major: true,
		negs: [2]
	}, {
		id: "gabra_krestos_the_hermit",
		name: {
			english: "Gabra Krestos the hermit",
			amharic: "ገብረ ክርስቶስ/ገብረ መርአዊ"
		},
		description: {
			english: "Commemoration of  Gabra Krestos the hermit.",
			amharic: "የገብረ ክርስቶስ ገዳማዊ መታሰቢያ።"
		},
		major: true,
		negs: [9]
	}],
	"15": [{
		id: "cyriacus_julietta",
		name: {
			english: "St. Cyriacus and St. Julietta",
			amharic: "ቂርቆስና እየሉጣ"
		},
		description: {
			english: "Commemoration of St. Cyriacus and St. Julietta.",
			amharic: "የቅዱስ ቂርቆስና የቅድስት እየሉጣ መታሰቢያ።"
		},
		major: true,
		negs: [11, 5]
	}, {
		id: "saint_stefanos_migration_of_his_body",
		name: {
			english: "Saint Stefanos",
			amharic: "ቅዱስ እስጢፋኖስ "
		},
		description: {
			english: "Commemoration  of Saint Estifanos the First Martyr migration of his body",
			amharic: "የቅዱስ እስጢፋኖስ ሰማዕት (ቀዳሚ ሰማዕትና ሊቀ ዲያቆናት) አካል ሽግግራቸው መታሰቢያ"
		},
		major: false,
		negs: []
	}],
	"16": [{
		id: "kidane_meheret",
		name: {
			english: "Kidane Meheret - Our Lady, Covenant of Mercy",
			amharic: "ኪዳነ ምህረት"
		},
		description: {
			english: "Commemoration of Kidane Meheret (Covenant of Mercy).",
			amharic: "የኪዳነ ምህረት መታሰቢያ።"
		},
		major: true,
		negs: [12, 6]
	}, {
		id: "johannis_welde_negedguad_16",
		name: {
			english: "John the son of the Thunder (Yohannis Welde Negedguad)",
			amharic: "ዮሐንስ ወልደ ነጎድጓድ"
		},
		description: {
			english: "Commemoration of John, the Son of Thunder his taken away to heaven.",
			amharic: "የዮሐንስ ወልደ ነጎድጓድ ወደ ሰማይ መውሰዳቸው መታሰቢያ።"
		},
		major: false,
		negs: [11]
	}],
	"17": [
		{
			id: "saint_stefanos",
			name: {
				english: "Saint Stefanos (Stephen the Martyr) - the First Martyr and Archdeacon)",
				amharic: "ቅዱስ እስጢፋኖስ ፣ ሐዋርያውያዕቆብ ወልደ ዘብዲዮስ ፣ አባ ገሪማ"
			},
			description: {
				english: "Commemoration of Saint Stephen the Martyr (First Martyr and Archdeacon) ordination date",
				amharic: "የቅዱስ እስጢፋኖስ ሰማዕት (ቀዳሚ ሰማዕትና ሊቀ ዲያቆናት)  የክህነት ዘመቻቸው መታሰቢያ"
			},
			major: true,
			negs: [2]
		},
		{
			id: "james_the_apostle_17",
			name: {
				english: " James the apostle",
				amharic: " ሐዋርያው ያዕቆብ ወልደ ዘብዲዮስ"
			},
			description: {
				english: "Commemoration of James the Apostle.",
				amharic: "የሐዋርያው ያዕቆብ ወልደ ዘብዲዮስ መታሰቢያ።"
			},
			major: true,
			negs: [8]
		},
		{
			id: "abba_gerima",
			name: {
				english: "Abba Gerima (one of the Nine saints)",
				amharic: "አባ ገሪማ"
			},
			description: {
				english: "Commemoration of  Abba Gerima (one of the Nine Saints).",
				amharic: "የአባ ገሪማ (ከዘጠኙ ቅዱሳን አንዱ) መታሰቢያ።"
			},
			major: true,
			negs: []
		}
	],
	"18": [
		{
			id: "philip_the_apostle",
			name: {
				english: "Philip the Apostle /Abune Ewostatewos",
				amharic: "ሐዋርያው ፊሊጶስ "
			},
			description: {
				english: "Commemoration of Philip the Apostle.",
				amharic: "የሐዋርያው ፊሊጶስ መታሰቢያ።"
			},
			major: true,
			negs: [3]
		},
		{
			id: "abune_ewostatewos",
			name: {
				english: "Abune_Ewostatewos",
				amharic: "አቡነ ኢዩስጣቲዮስ"
			},
			description: {
				english: "Commemoration of  Abune Ewostatewos.",
				amharic: "የአቡነ ኢዩስጣቲዮስ መታሰቢያ።"
			},
			major: true,
			negs: [1]
		},
		{
			id: "james_the_apostle_18",
			name: {
				english: " James the apostle",
				amharic: " ሐዋርያው ያዕቆብ ወልደ ዘብዲዮስ"
			},
			description: {
				english: "Commemoration of James the Apostle.",
				amharic: "የሐዋርያው ያዕቆብ ወልደ ዘብዲዮስ መታሰቢያ።"
			},
			major: false,
			negs: [11]
		}
	],
	"19": [{
		id: "gabriel_archangel_rescue_of_the_three_youths",
		name: {
			english: "Gabriel the Archangel",
			amharic: "ቅዱስ ገብርኤል"
		},
		description: {
			english: "Commemoration of Archangel Gabriel is dedicated to the rescue of the three youths (Sidraq, Misaq, and Abdenago).",
			amharic: "ሊቀ መላእክት ገብርኤል ሦስቱን ወጣቶች (ሲድራቅ፣ ሚሳቅና አብደናጎን) ማዳን መታሰቢያ"
		},
		major: true,
		negs: [4]
	}, {
		id: "gabriel_archangel_rescue_of_rescue_of_quirqos_and_his_mother",
		name: {
			english: "Gabriel the Archangel",
			amharic: "ቅዱስ ገብርኤል"
		},
		description: {
			english: "Commemoration of Archangel Gabriel is dedicated to the rescue of rescue of Quirqos and his mother, Saint Iyeluta (Julitta). .",
			amharic: "የእግዚአብሔር መልአክ ቅዱስ ገብርኤል ቂርቆስን እና እናቱን ቅድስት ኢየሉጣን ማዳን መታሰቢያ"
		},
		major: false,
		negs: [11]
	}],
	"20": [{
		id: "hnstata_betkerestyan",
		name: {
			english: "Hnstata Betkerestyan",
			amharic: "ሕንፀተ ቤተ ክርስቲያን"
		},
		description: {
			english: "Commemoration of the building of the church in the name of Our Holy Virgin Mary.",
			amharic: "ሄነሳተ ቤተ ክርስቲያን - ለቅድስት ድንግል ማርያም የተሰጠች የመጀመሪያዋ ቤተ ክርስቲያን በፊልጵስዩስ መመሥረት"
		},
		major: true,
		negs: [10]
	}],
	"21": [
		{
			id: "egzeet_na_maryam_departure",
			name: {
				english: "Egze'et-na Maryam",
				amharic: "ቅድስት ድንግል ማርያም"
			},
			description: {
				english: "The departure of Our Holy Mother.",
				amharic: "የቅድስት ድንግል ማርያም ዕርገት"
			},
			major: false,
			negs: [5]
		},
		{
			id: "egzeet_na_maryam_debre_mitmak",
			name: {
				english: "Egze'et-na Maryam",
				amharic: "ቅድስት ድንግል ማርያም"
			},
			description: {
				english: "The appearance of Our Holy Mother Virgin Mariam in the church of Debre Mitmak",
				amharic: "የቅድስት ድንግል ማርያም በደብረ ምጥማቅ ቤተ ክርስቲያን መገለጥ።"
			},
			major: false,
			negs: [9]
		},
		{
			id: "egzeet_na_maryam_prayed_at_golgota",
			name: {
				english: "Egze'et-na Maryam",
				amharic: "ቅድስት ድንግል ማርያም"
			},
			description: {
				english: "Sene Golgota - Our Holy Mother Virgin Mariam prayed at Golgota",
				amharic: "ሰኔ ጎልጎታ - ቅድስት ድንግል ማርያም በጎልጎታ ጸለየች"
			},
			major: false,
			negs: [10]
		}
	],
	"22": [
		{
			id: "archangel_uriel",
			name: {
				english: "Archangel Uriel",
				amharic: "ቅዱስ ኡራኤል"
			},
			description: {
				english: "Archangel Uriel received covenant and ordained as an Archangel",
				amharic: "ሊቀ መላእክት ዑራኤል ቃል ኪዳን ተቀብሎ ሊቀ መልአክ ሆኖ ተሾመ።"
			},
			major: false,
			negs: [11]
		},
		{
			id: "saint_lukas",
			name: {
				english: "Saint Lukas",
				amharic: "ቅዱስ ሉቃስ"
			},
			description: {
				english: "Saint Mark departed from this world",
				amharic: "ቅዱስ ማርቆስ ከዚህ ዓለም በሞት ተለየ"
			},
			major: true,
			negs: [2]
		},
		{
			id: "saint_daqsyos",
			name: {
				english: "Saint Daqsyos",
				amharic: "ቅዱስ ደቅስዮስ"
			},
			description: {
				english: "Saint_Daqsyos",
				amharic: "ቅዱስ ደቅስዮስ"
			},
			major: true,
			negs: [4]
		},
		{
			id: "bisrate_gebriel",
			name: {
				english: "bisrate gebriel ",
				amharic: "ብስራተ ገብርኤል"
			},
			description: {
				english: "Commemoration of the Annunciation",
				amharic: "ብስራተ ገብርኤል"
			},
			major: true,
			negs: [4]
		}
	],
	"23": [{
		id: "saint_georgis_of_Lydda",
		name: {
			english: "Saint Georgis - George of Lydda",
			amharic: "ቅዱስ ጊዮርጊስ"
		},
		description: {
			english: " Saint Georgis - George of Lydda",
			amharic: "ቅዱስ ጊዮርጊስ "
		},
		major: false,
		negs: [8]
	}, {
		id: "saint_georgis_the_battle_of_adwa",
		name: {
			english: "Saint Giorgis (George)-The Battle of Adwa",
			amharic: "ቅዱስ ጊዮርጊስ - የአድዋ ጦርነት"
		},
		description: {
			english: "Saint Giorgis (George)-The Battle of Adwa",
			amharic: "ቅዱስ ጊዮርጊስ - የአድዋ ጦርነት"
		},
		major: true,
		negs: [6]
	}],
	"24": [
		{
			id: "saint_georgis_scattering_of_his_bone",
			name: {
				english: "Saint Georgis",
				amharic: "ቅዱስ ጊዮርጊስ"
			},
			description: {
				english: " Feast of the Great Martyr Saint George, the scattering of his bone",
				amharic: "ቅዱስ ጊዮርጊስ የአጥንቱ ፍልሰት መታሰቢያ"
			},
			major: false,
			negs: [5]
		},
		{
			id: "takla_haymanot_diparted_from_this_world",
			name: {
				english: "Abuna Takla Haymanot",
				amharic: "አቡነ ተክለ ሐይማኖት"
			},
			description: {
				english: "Abuna Takla Haymanot departed from this world",
				amharic: "አቡነ ተክለ ሃይማኖት ከዚህ ዓለም በሞት ተለዩ"
			},
			major: true,
			negs: [12]
		},
		{
			id: "takla_haymanot_legs_broke",
			name: {
				english: "Abuna Takla Haymanot",
				amharic: "አቡነ ተክለ ሐይማኖት"
			},
			description: {
				english: "Having stood for 7 years, one of his legs broke",
				amharic: "ለሰባት ዓመታት ከቆሙ በኋላ አንደኛው እግራቸው ተሰበረ።"
			},
			major: true,
			negs: [5]
		},
		{
			id: "takla_haymanot_birth_date",
			name: {
				english: "Abuna Takla Haymanot",
				amharic: "አቡነ ተክለ ሐይማኖት"
			},
			description: {
				english: "Abuna Takla Haymanot's birth date",
				amharic: "የአቡነ ተክለ ሃይማኖት የልደት ቀን"
			},
			major: false,
			negs: [4]
		},
		{
			id: "saint_kirstos_semera",
			name: {
				english: "Saint Kirstos Semera",
				amharic: "ቅድስት ክርስረቶስ ሰምራ "
			},
			description: {
				english: "Saint Kirstos Semera",
				amharic: "ቅድስት ክርስረቶስ ሰምራ "
			},
			major: true,
			negs: [12]
		},
		{
			id: "24_heavenly_priests",
			name: {
				english: "24 Heavenly Priests",
				amharic: "24ቱ ካህናተ ሰማይ"
			},
			description: {
				english: "24 Heavenly Priests",
				amharic: "24ቱ ካህናተ ሰማይ"
			},
			major: true,
			negs: [3]
		}
	],
	"25": [{
		id: "abune_habibe",
		name: {
			english: "Abune Habibe",
			amharic: "አቡነ ሀቢብ (አባ ቡላ)"
		},
		description: {
			english: "Abune_Habibe",
			amharic: "አረጋዊው ዮሴፍ "
		},
		major: true,
		negs: [2]
	}, {
		id: "saint_jude_son_of_alpheus",
		name: {
			english: "Saint Jude, son of Alpheus, the Apostle",
			amharic: "ቅዱስ ይሁዳ ዘአልፍዮስ ሐዋርያው"
		},
		description: {
			english: "Saint Jude, son of Alpheus, the Apostle his martyrdom",
			amharic: "ቅዱስ ይሁዳ ዘአልፍዮስ ሐዋርያውሰማዕትነቱ"
		},
		major: false,
		negs: [10]
	}],
	"26": [
		{
			id: "saint_joseph",
			name: {
				english: "Saint Joseph ",
				amharic: "አረጋዊው ዮሴፍ"
			},
			description: {
				english: "Saint Joseph",
				amharic: "አረጋዊው ዮሴፍ "
			},
			major: true,
			negs: [11]
		},
		{
			id: "abba_salama_frumentius",
			name: {
				english: " Abba_Salama_Frumentius, the Enlightener of Ethiopia",
				amharic: "አባ ሰላማ ከሳቴ ብርሀን"
			},
			description: {
				english: "Abba_Salama_Frumentius, the Enlightener of Ethiopia",
				amharic: "አባ ሰላማ ከሳቴ ብርሀን "
			},
			major: true,
			negs: [11]
		},
		{
			id: "thomas_the_apostle",
			name: {
				english: "Thomas the apostle",
				amharic: " ቶማስ ዘህንደኬ"
			},
			description: {
				english: "Thomas the apostle",
				amharic: "ቶማስ ዘህንደኬ "
			},
			major: true,
			negs: [9]
		},
		{
			id: "abune_habte_mariam",
			name: {
				english: "Abune Habte Mariam",
				amharic: "አቡነ ሀብተ ማርያም"
			},
			description: {
				english: "Abune Habte Mariam",
				amharic: "አቡነ ሀብተ ማርያም"
			},
			major: true,
			negs: [3]
		},
		{
			id: "aba_eyesus_moea",
			name: {
				english: "Aba Eyesus Moe`a",
				amharic: "አባ ኢየሱስ ሞአ"
			},
			description: {
				english: "Saint Eyesus Moe`a",
				amharic: "አባ ኢየሱስ ሞአ "
			},
			major: true,
			negs: []
		}
	],
	"27": [
		{
			id: "saint_marqorewos",
			name: {
				english: "Saint Marqorewos (Merkorios)/ Abune Habibe",
				amharic: "ቅዱስ መርቆሬዎስ ፣አቡነ ሀቢብ (አባ ቡላ)"
			},
			description: {
				english: "Saint Joseph",
				amharic: "አረጋዊው ዮሴፍ "
			},
			major: true,
			negs: [3]
		},
		{
			id: "medhane_alem",
			name: {
				english: "Medhane Alem -The Saviour of the world/ Abune Mebea Zion",
				amharic: "መድሐኔአለም "
			},
			description: {
				english: "Medhane Alem -The Saviour of the world",
				amharic: "የዓለም መድኃኒት"
			},
			major: true,
			negs: [7]
		},
		{
			id: "abune_mebea_zion",
			name: {
				english: " Abune Mebea Zion",
				amharic: "አቡነ መባዓ ፅዮን"
			},
			description: {
				english: "Abune Mebea Zion",
				amharic: "አቡነ መባዓ ፅዮን"
			},
			major: false,
			negs: [2]
		}
	],
	"28": [{
		id: "ammanuel",
		name: {
			english: "ammanuel",
			amharic: "አማኑኤል"
		},
		description: {
			english: "ammanuel",
			amharic: "አማኑኤል"
		},
		major: true,
		negs: [
			2,
			5,
			9
		]
	}],
	"29": [
		{
			id: "baale_wold",
			name: {
				english: "Ba`ale Wold",
				amharic: "በዓለወልድ"
			},
			description: {
				english: "Ba`ale Wold (Feast of God The Son)",
				amharic: "ዮሐንስ መጥምቅ"
			},
			major: true,
			negs: [4, 5]
		},
		{
			id: "saint_lalibela",
			name: {
				english: "Saint Lalibela",
				amharic: "ቅዱስ ላሊበላ"
			},
			description: {
				english: "Saint Lalibela",
				amharic: "ቅዱስ ላሊበላ"
			},
			major: true,
			negs: [4]
		},
		{
			id: "saint_arsema_29",
			name: {
				english: "Saint Arsema",
				amharic: "አርሴማ"
			},
			description: {
				english: "Commemoration of The Martyrdom (Beheading) of Kidist Arsema",
				amharic: "የቅድስት አርሴማ ሰማዕትነት (ራስ መቁረጥ)"
			},
			major: false,
			negs: [1]
		}
	],
	"30": [{
		id: "john_baptist",
		name: {
			english: "John the baptist",
			amharic: "ዮሐንስ መጥምቅ "
		},
		description: {
			english: "John the baptist",
			amharic: "ዮሐንስ መጥምቅ"
		},
		major: true,
		negs: [10]
	}, {
		id: "saint_markos",
		name: {
			english: "Saint_Markos",
			amharic: "ቅዱስ ማርቆስ"
		},
		description: {
			english: "Saint Markos /St. Mark the Evangelist/",
			amharic: "የቅዱስ ማርቆስ የልደት"
		},
		major: true,
		negs: [2, 8]
	}]
};
var _MonthGrid = class _MonthGrid {
	constructor(config = {}) {
		this._validateConfig(config);
		const current = Kenat.now().getEthiopian();
		this.year = config.year ?? current.year;
		this.month = config.month ?? current.month;
		this.weekStart = config.weekStart ?? 1;
		this.useGeez = config.useGeez ?? false;
		this.weekdayLang = config.weekdayLang ?? "amharic";
		this.holidayFilter = config.holidayFilter ?? null;
		this.mode = config.mode ?? null;
		this.showAllSaints = config.showAllSaints ?? false;
	}
	_validateConfig(config) {
		const { year, month, weekStart, weekdayLang } = config;
		if (year !== void 0 && month === void 0 || year === void 0 && month !== void 0) throw new InvalidGridConfigError("If providing year or month, both must be provided.");
		if (year !== void 0) validateNumericInputs("MonthGrid.constructor", { year });
		if (month !== void 0) validateNumericInputs("MonthGrid.constructor", { month });
		if (weekStart !== void 0) {
			validateNumericInputs("MonthGrid.constructor", { weekStart });
			if (weekStart < 0 || weekStart > 6) throw new InvalidGridConfigError(`Invalid weekStart value: ${weekStart}. Must be between 0 and 6.`);
		}
		if (weekdayLang !== void 0) {
			if (typeof weekdayLang !== "string" || !Object.keys(daysOfWeek).includes(weekdayLang)) throw new InvalidGridConfigError(`Invalid weekdayLang: "${weekdayLang}". Must be one of [${Object.keys(daysOfWeek).join(", ")}].`);
		}
	}
	static create(config = {}) {
		return new _MonthGrid(config).generate();
	}
	generate() {
		const rawDays = this._getRawDays();
		const holidays = this._getFilteredHolidays();
		const saints = this._getSaintsMap();
		const paddedDays = this._mergeDays(rawDays, holidays, saints);
		const headers = this._getWeekdayHeaders();
		const monthName = this._getLocalizedMonthName();
		return {
			headers,
			days: paddedDays,
			year: this._getLocalizedYear(),
			month: this.month,
			monthName,
			up: __name(() => this.up().generate(), "up"),
			down: __name(() => this.down().generate(), "down")
		};
	}
	_getRawDays() {
		return new Kenat(`${this.year}/${this.month}/1`).getMonthCalendar(this.year, this.month, this.useGeez);
	}
	_getFilteredHolidays() {
		let filter = this.holidayFilter;
		if (this.mode === "christian") filter = [HolidayTags.CHRISTIAN];
		if (this.mode === "muslim") filter = [HolidayTags.MUSLIM];
		if (this.mode === "public") filter = [HolidayTags.PUBLIC];
		return getHolidaysInMonth(this.year, this.month, {
			lang: this.weekdayLang,
			filter
		});
	}
	_getSaintsMap() {
		if (this.mode !== "christian") return {};
		const map = {};
		Object.entries(nigs_default).forEach(([dayStr, entries]) => {
			const day = Number(dayStr);
			entries.forEach((entry) => {
				const isNigs = entry.negs.includes(this.month);
				if (!isNigs && !this.showAllSaints) return;
				if (!map[day]) map[day] = [];
				map[day].push({
					key: entry.id,
					name: entry.name[this.weekdayLang] || entry.name.english,
					description: entry.description[this.weekdayLang] || entry.description.english,
					isNigs,
					tags: [
						HolidayTags.RELIGIOUS,
						HolidayTags.CHRISTIAN,
						isNigs ? "NIGS" : "SAINT_DAY"
					]
				});
			});
		});
		return map;
	}
	_mergeDays(rawDays, holidaysList, saintsMap) {
		const today = Kenat.now().getEthiopian();
		const labels = daysOfWeek[this.weekdayLang] || daysOfWeek.amharic;
		const monthLabels = monthNames[this.weekdayLang] || monthNames.amharic;
		const holidayMap = {};
		holidaysList.forEach((h) => {
			const key = `${h.ethiopian.year}-${h.ethiopian.month}-${h.ethiopian.day}`;
			if (!holidayMap[key]) holidayMap[key] = [];
			holidayMap[key].push(h);
		});
		const mapped = rawDays.map((day) => {
			const eth = day.ethiopian;
			const greg = day.gregorian;
			const weekday = getWeekday(eth);
			const key = `${eth.year}-${eth.month}-${eth.day}`;
			let holidays = holidayMap[key] || [];
			if (this.mode === "christian") holidays = holidays.concat(saintsMap[eth.day] || []);
			if (this.mode === "muslim" && weekday === 5) {
				const j = holidayInfo.jummah;
				holidays.push({
					key: "jummah",
					name: j.name[this.weekdayLang] || j.name.english,
					description: j.description[this.weekdayLang] || j.description.english,
					tags: [HolidayTags.RELIGIOUS, HolidayTags.MUSLIM]
				});
			}
			return {
				ethiopian: {
					year: this.useGeez ? toGeez(eth.year) : eth.year,
					month: this.useGeez ? monthLabels[eth.month - 1] : eth.month,
					day: this.useGeez ? toGeez(eth.day) : eth.day
				},
				gregorian: greg,
				weekday,
				weekdayName: labels[weekday],
				isToday: eth.year === today.year && eth.month === today.month && eth.day === today.day,
				holidays
			};
		});
		const offset = ((mapped.length > 0 ? mapped[0].weekday : new Date(this.year, this.month - 1, 1).getDay()) - this.weekStart + 7) % 7;
		return Array(offset).fill(null).concat(mapped);
	}
	_getWeekdayHeaders() {
		const labels = daysOfWeek[this.weekdayLang] || daysOfWeek.amharic;
		return labels.slice(this.weekStart).concat(labels.slice(0, this.weekStart));
	}
	_getLocalizedMonthName() {
		return (monthNames[this.weekdayLang] || monthNames.amharic)[this.month - 1];
	}
	_getLocalizedYear() {
		return this.useGeez ? toGeez(this.year) : this.year;
	}
	up() {
		if (this.month === 13) {
			this.month = 1;
			this.year++;
		} else this.month++;
		return this;
	}
	down() {
		if (this.month === 1) {
			this.month = 13;
			this.year--;
		} else this.month--;
		return this;
	}
};
__name(_MonthGrid, "MonthGrid");
var MonthGrid = _MonthGrid;
function formatStandard(etDate, lang = "amharic") {
	return `${(monthNames[lang] || monthNames.amharic)[etDate.month - 1] || `Month${etDate.month}`} ${etDate.day} ${etDate.year}`;
}
__name(formatStandard, "formatStandard");
function formatInGeezAmharic(etDate) {
	return `${monthNames.amharic[etDate.month - 1] || `Month${etDate.month}`} ${toGeez(etDate.day)} ${toGeez(etDate.year)}`;
}
__name(formatInGeezAmharic, "formatInGeezAmharic");
function formatWithTime(etDate, time, lang = "amharic") {
	return `${formatStandard(etDate, lang)} ${time.format({
		lang,
		useGeez: false,
		zeroAsDash: false
	})}`;
}
__name(formatWithTime, "formatWithTime");
function formatWithWeekday(etDate, lang = "amharic", useGeez = false) {
	const weekdayIndex = getWeekday(etDate);
	return `${daysOfWeek[lang]?.[weekdayIndex] || daysOfWeek.amharic[weekdayIndex]}, ${monthNames[lang]?.[etDate.month - 1] || `Month${etDate.month}`} ${useGeez ? toGeez(etDate.day) : etDate.day} ${useGeez ? toGeez(etDate.year) : etDate.year}`;
}
__name(formatWithWeekday, "formatWithWeekday");
function formatGregorianStandard(gDate) {
	return `${monthNames.gregorian[gDate.month - 1] || `Month${gDate.month}`} ${gDate.day}, ${gDate.year}`;
}
__name(formatGregorianStandard, "formatGregorianStandard");
function formatGregorianWithWeekday(gDate, lang = "english") {
	const jsDate = /* @__PURE__ */ new Date(0);
	jsDate.setUTCFullYear(gDate.year, gDate.month - 1, gDate.day);
	const weekdayIndex = jsDate.getUTCDay();
	return `${daysOfWeek[lang]?.[weekdayIndex] || daysOfWeek.english[weekdayIndex]}, ${formatGregorianStandard(gDate)}`;
}
__name(formatGregorianWithWeekday, "formatGregorianWithWeekday");
function formatGregorianWithTime(gDate, time, lang = "amharic") {
	return `${formatGregorianStandard(gDate)} ${time.format({
		lang,
		useGeez: false,
		zeroAsDash: false
	})}`;
}
__name(formatGregorianWithTime, "formatGregorianWithTime");
function formatShort(etDate) {
	return `${etDate.year}/${etDate.month.toString().padStart(2, "0")}/${etDate.day.toString().padStart(2, "0")}`;
}
__name(formatShort, "formatShort");
function toISODateString(etDate, time = null) {
	const y = etDate.year;
	const m = etDate.month.toString().padStart(2, "0");
	const d = etDate.day.toString().padStart(2, "0");
	if (!time) return `${y}-${m}-${d}`;
	return `${y}-${m}-${d}T${time.hour.toString().padStart(2, "0")}:${time.minute.toString().padStart(2, "0")}${time.period === "night" ? "+12h" : ""}`;
}
__name(toISODateString, "toISODateString");
function toGregorianISODateString(gDate, time = null) {
	const y = gDate.year;
	const m = gDate.month.toString().padStart(2, "0");
	const d = gDate.day.toString().padStart(2, "0");
	if (!time) return `${y}-${m}-${d}`;
	const { hour, minute } = time.toGregorian();
	return `${y}-${m}-${d}T${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`;
}
__name(toGregorianISODateString, "toGregorianISODateString");
var _Kenat = class _Kenat {
	constructor(input, timeObj = null) {
		let year, month, day;
		if (!input) {
			const today = /* @__PURE__ */ new Date();
			const ethiopianToday = toEC(today.getFullYear(), today.getMonth() + 1, today.getDate());
			year = ethiopianToday.year;
			month = ethiopianToday.month;
			day = ethiopianToday.day;
			this.time = Time.fromGregorian(today.getHours(), today.getMinutes());
		} else if (input instanceof Date) {
			const ethiopianDate = toEC(input.getFullYear(), input.getMonth() + 1, input.getDate());
			year = ethiopianDate.year;
			month = ethiopianDate.month;
			day = ethiopianDate.day;
			this.time = Time.fromGregorian(input.getHours(), input.getMinutes());
		} else if (typeof input === "object" && input !== null && "year" in input && "month" in input && "day" in input) {
			year = input.year;
			month = input.month;
			day = input.day;
			const t = timeObj || {
				hour: 12,
				minute: 0,
				period: "day"
			};
			this.time = new Time(t.hour, t.minute, t.period);
		} else if (typeof input === "string") {
			const parts = input.split(/[-/]/).map(Number);
			if (parts.length === 3 && !parts.some(isNaN)) [year, month, day] = parts;
			else throw new InvalidDateFormatError(input);
			const t = timeObj || {
				hour: 12,
				minute: 0,
				period: "day"
			};
			this.time = new Time(t.hour, t.minute, t.period);
		} else throw new UnrecognizedInputError(input);
		if (!isValidEthiopianDate(year, month, day)) throw new InvalidEthiopianDateError(year, month, day);
		this.ethiopian = {
			year,
			month,
			day
		};
	}
	static now() {
		return new _Kenat();
	}
	getGregorian() {
		const { year, month, day } = this.ethiopian;
		return toGC(year, month, day);
	}
	getEthiopian() {
		return this.ethiopian;
	}
	getDate(options = {}) {
		const { calendar = "ethiopian" } = options;
		return calendar === "gregorian" ? this.getGregorian() : this.getEthiopian();
	}
	setTime(hour, minute, period) {
		const newKenat = new _Kenat(this.ethiopian);
		newKenat.time = new Time(hour, minute, period);
		return newKenat;
	}
	getBahireHasab() {
		return getBahireHasab(this.ethiopian.year);
	}
	toString(options = {}) {
		const { calendar = "ethiopian" } = options;
		if (calendar === "gregorian") return formatGregorianWithTime(this.getGregorian(), this.time);
		return formatWithTime(this.ethiopian, this.time);
	}
	format(options = {}) {
		const { calendar = "ethiopian", lang = "amharic", showWeekday = false, useGeez = false, includeTime = false } = options;
		if (calendar === "gregorian") {
			const gregorian = this.getGregorian();
			if (showWeekday && includeTime) return `${formatGregorianWithWeekday(gregorian, lang)} ${this.time.format({
				lang,
				useGeez: false
			})}`;
			if (showWeekday) return formatGregorianWithWeekday(gregorian, lang);
			if (includeTime) return formatGregorianWithTime(gregorian, this.time, lang);
			return formatGregorianStandard(gregorian);
		}
		if (showWeekday && includeTime) return `${formatWithWeekday(this.ethiopian, lang, useGeez)} ${this.time.format({
			lang,
			useGeez
		})}`;
		if (showWeekday) return formatWithWeekday(this.ethiopian, lang, useGeez);
		if (includeTime) return formatWithTime(this.ethiopian, this.time, lang);
		return useGeez && lang === "amharic" ? formatInGeezAmharic(this.ethiopian) : formatStandard(this.ethiopian, lang);
	}
	formatInGeezAmharic() {
		return formatInGeezAmharic(this.ethiopian);
	}
	formatWithWeekday(lang = "amharic", useGeez = false) {
		return formatWithWeekday(this.ethiopian, lang, useGeez);
	}
	formatShort() {
		return formatShort(this.ethiopian);
	}
	toISOString(options = {}) {
		const { calendar = "ethiopian" } = options;
		if (calendar === "gregorian") return toGregorianISODateString(this.getGregorian(), this.time);
		return toISODateString(this.ethiopian, this.time);
	}
	isHoliday(options = {}) {
		const { lang = "amharic" } = options;
		const { year, month, day } = this.ethiopian;
		return getHolidaysInMonth(year, month, { lang }).filter((holiday) => holiday.ethiopian.day === day);
	}
	getMonthCalendar(year = this.ethiopian.year, month = this.ethiopian.month, useGeez = false) {
		const daysInMonth = getEthiopianDaysInMonth(year, month);
		const calendar = [];
		for (let day = 1; day <= daysInMonth; day++) {
			const ethDate = {
				year,
				month,
				day
			};
			const gregDate = toGC(year, month, day);
			calendar.push({
				ethiopian: {
					...ethDate,
					display: useGeez ? `${monthNames.amharic[month - 1]} ${toGeez(day)} ${toGeez(year)}` : `${monthNames.amharic[month - 1]} ${day} ${year}`
				},
				gregorian: {
					...gregDate,
					display: `${gregDate.year}-${gregDate.month.toString().padStart(2, "0")}-${gregDate.day.toString().padStart(2, "0")}`
				}
			});
		}
		return calendar;
	}
	printThisMonth(useGeez = false) {
		const { year, month } = this.getEthiopian();
		printMonthCalendarGrid(year, month, this.getMonthCalendar(year, month, useGeez), useGeez);
	}
	static getMonthCalendar(year, month, options = {}) {
		const { useGeez = false, weekdayLang = "amharic", weekStart = 0, holidayFilter = null, mode = "public" } = options;
		const monthGrid = MonthGrid.create({
			year,
			month,
			useGeez,
			weekdayLang,
			weekStart,
			holidayFilter,
			mode
		});
		return {
			month,
			monthName: monthGrid.monthName,
			year: monthGrid.year,
			headers: monthGrid.headers,
			days: monthGrid.days
		};
	}
	static getYearCalendar(year, options = {}) {
		const { useGeez = false, weekdayLang = "amharic", weekStart = 0, holidayFilter = null } = options;
		const fullYear = [];
		for (let month = 1; month <= 13; month++) {
			const monthGrid = MonthGrid.create({
				year,
				month,
				useGeez,
				weekdayLang,
				weekStart,
				holidayFilter
			});
			fullYear.push({
				month,
				monthName: monthGrid.monthName,
				year: monthGrid.year,
				headers: monthGrid.headers,
				days: monthGrid.days
			});
		}
		return fullYear;
	}
	static generateDateRange(startDate, endDate) {
		if (!(startDate instanceof _Kenat)) throw new InvalidInputTypeError("generateDateRange", "startDate", "Kenat instance", startDate);
		if (!(endDate instanceof _Kenat)) throw new InvalidInputTypeError("generateDateRange", "endDate", "Kenat instance", endDate);
		const range = [];
		let currentDate = startDate;
		if (startDate.isAfter(endDate)) return [];
		while (currentDate.isBefore(endDate) || currentDate.isSameDay(endDate)) {
			range.push(currentDate);
			currentDate = currentDate.addDays(1);
		}
		return range;
	}
	add(amount, unit) {
		if (typeof amount !== "number") throw new Error("Amount must be a number");
		let newDate;
		switch (unit) {
			case "days":
				newDate = addDays(this.ethiopian, amount);
				break;
			case "months":
				newDate = addMonths(this.ethiopian, amount);
				break;
			case "years":
				newDate = addYears(this.ethiopian, amount);
				break;
			default: throw new Error(`Invalid unit: ${unit}. Use 'days', 'months', or 'years'`);
		}
		const newKenat = new _Kenat(newDate);
		if (this.time) newKenat.time = this.time;
		return newKenat;
	}
	subtract(amount, unit) {
		return this.add(-amount, unit);
	}
	addDays(days) {
		return this.add(days, "days");
	}
	addMonths(months) {
		return this.add(months, "months");
	}
	addYears(years) {
		return this.add(years, "years");
	}
	diffInDays(other) {
		return diffInDays(this.ethiopian, other.getEthiopian());
	}
	diffInMonths(other) {
		return diffInMonths(this.ethiopian, other.getEthiopian());
	}
	diffInYears(other) {
		return diffInYears(this.ethiopian, other.getEthiopian());
	}
	getCurrentTime() {
		const now = /* @__PURE__ */ new Date();
		const hour = now.getHours();
		const minute = now.getMinutes();
		return Time.fromGregorian(hour, minute);
	}
	isBefore(other) {
		return this.diffInDays(other) < 0;
	}
	isAfter(other) {
		return this.diffInDays(other) > 0;
	}
	isSameDay(other) {
		const otherEth = other.getEthiopian();
		return this.ethiopian.year === otherEth.year && this.ethiopian.month === otherEth.month && this.ethiopian.day === otherEth.day;
	}
	isSameMonth(other) {
		const otherEth = other.getEthiopian();
		return this.ethiopian.year === otherEth.year && this.ethiopian.month === otherEth.month;
	}
	isSameYear(other) {
		const otherEth = other.getEthiopian();
		return this.ethiopian.year === otherEth.year;
	}
	toJSON() {
		return {
			ethiopian: { ...this.ethiopian },
			gregorian: this.getGregorian(),
			time: this.time ? {
				hour: this.time.hour,
				minute: this.time.minute,
				period: this.time.period
			} : null
		};
	}
	startOf(unit) {
		switch (unit) {
			case "day": {
				const startOfDay = new _Kenat(`${this.ethiopian.year}/${this.ethiopian.month}/${this.ethiopian.day}`);
				startOfDay.time = new Time(12, 0, "day");
				return startOfDay;
			}
			case "month": {
				const startOfMonth = new _Kenat(`${this.ethiopian.year}/${this.ethiopian.month}/1`);
				if (this.time) startOfMonth.time = this.time;
				return startOfMonth;
			}
			case "year": {
				const startOfYear = new _Kenat(`${this.ethiopian.year}/1/1`);
				if (this.time) startOfYear.time = this.time;
				return startOfYear;
			}
			default: throw new Error(`Invalid unit: ${unit}. Use 'day', 'month', or 'year'`);
		}
	}
	endOf(unit) {
		switch (unit) {
			case "day": {
				const endOfDay = new _Kenat(`${this.ethiopian.year}/${this.ethiopian.month}/${this.ethiopian.day}`);
				endOfDay.time = new Time(12, 0, "night");
				return endOfDay;
			}
			case "month": {
				const lastDay = getEthiopianDaysInMonth(this.ethiopian.year, this.ethiopian.month);
				const endOfMonth = new _Kenat(`${this.ethiopian.year}/${this.ethiopian.month}/${lastDay}`);
				if (this.time) endOfMonth.time = this.time;
				return endOfMonth;
			}
			case "year": {
				const lastDayOfPagume = getEthiopianDaysInMonth(this.ethiopian.year, 13);
				const endOfYear = new _Kenat(`${this.ethiopian.year}/13/${lastDayOfPagume}`);
				if (this.time) endOfYear.time = this.time;
				return endOfYear;
			}
			default: throw new Error(`Invalid unit: ${unit}. Use 'day', 'month', or 'year'`);
		}
	}
	startOfMonth() {
		return this.startOf("month");
	}
	endOfMonth() {
		return this.endOf("month");
	}
	isLeapYear() {
		return isEthiopianLeapYear(this.ethiopian.year);
	}
	weekday() {
		return getWeekday(this.ethiopian);
	}
	distanceTo(other, options = {}) {
		const breakdown = diffBreakdown(_Kenat._coerceToKenat(other).getEthiopian(), this.getEthiopian(), { units: options.units || [
			"years",
			"months",
			"days"
		] });
		if ((options.output || "object") === "string") return _Kenat.formatDistance(breakdown, options);
		return breakdown;
	}
	distanceFromToday(options = {}) {
		return new _Kenat().distanceTo(this, options);
	}
	static distanceToHoliday(holidayKey, options = {}) {
		const today = new _Kenat();
		const next = _Kenat._getHolidayOccurrence(holidayKey, today.getEthiopian(), "next");
		const prev = _Kenat._getHolidayOccurrence(holidayKey, today.getEthiopian(), "prev");
		const direction = options.direction || "auto";
		let target = next;
		if (direction === "past") target = prev;
		if (direction === "auto") target = Math.abs(diffInDays(next.getEthiopian(), today.getEthiopian())) <= Math.abs(diffInDays(prev.getEthiopian(), today.getEthiopian())) ? next : prev;
		return today.distanceTo(target, options);
	}
	static formatDistance(breakdown, options = {}) {
		const lang = options.lang || "english";
		const parts = [];
		const units = options.units || [
			"years",
			"months",
			"days"
		];
		const labels = lang === "amharic" ? {
			years: "ዓመት",
			months: "ወር",
			days: "ቀን"
		} : {
			years: "year",
			months: "month",
			days: "day"
		};
		const plural = __name((n, k) => lang === "amharic" ? labels[k] : n === 1 ? labels[k] : labels[k] + "s", "plural");
		if (units.includes("years") && typeof breakdown.years === "number") parts.push(`${breakdown.years} ${plural(breakdown.years, "years")}`);
		if (units.includes("months") && typeof breakdown.months === "number") parts.push(`${breakdown.months} ${plural(breakdown.months, "months")}`);
		if (units.includes("days") && typeof breakdown.days === "number") parts.push(`${breakdown.days} ${plural(breakdown.days, "days")}`);
		const base = parts.length ? parts.join(" ") : `0 ${plural(0, units[units.length - 1])}`;
		if (lang === "amharic") return `${base}`;
		return base;
	}
	static _coerceToKenat(input) {
		if (input instanceof _Kenat) return input;
		if (input instanceof Date) return new _Kenat(input);
		if (typeof input === "string") return new _Kenat(input);
		if (input && typeof input === "object" && "year" in input && "month" in input && "day" in input) return new _Kenat(input);
		throw new Error("Unsupported date input");
	}
	static _getHolidayOccurrence(holidayKey, refEth, which) {
		const candidates = [
			getHoliday(holidayKey, refEth.year),
			getHoliday(holidayKey, refEth.year - 1),
			getHoliday(holidayKey, refEth.year + 1)
		].filter((h) => Boolean(h)).map((h) => new _Kenat(h.ethiopian));
		const ref = new _Kenat(refEth);
		const sorted = candidates.sort((a, b) => diffInDays(a.getEthiopian(), ref.getEthiopian()) - diffInDays(b.getEthiopian(), ref.getEthiopian()));
		if (which === "prev") return candidates.filter((c) => diffInDays(c.getEthiopian(), ref.getEthiopian()) <= 0).sort((a, b) => Math.abs(diffInDays(b.getEthiopian(), ref.getEthiopian())) - Math.abs(diffInDays(a.getEthiopian(), ref.getEthiopian())))[0] || sorted[0];
		return candidates.filter((c) => diffInDays(c.getEthiopian(), ref.getEthiopian()) >= 0).sort((a, b) => Math.abs(diffInDays(a.getEthiopian(), ref.getEthiopian())) - Math.abs(diffInDays(b.getEthiopian(), ref.getEthiopian())))[0] || sorted[0];
	}
};
__name(_Kenat, "Kenat");
var Kenat = _Kenat;
function getFastingPeriod(fastKey, ethiopianYear) {
	const bh = getBahireHasab(ethiopianYear);
	switch (fastKey) {
		case FastingKeys.ABIY_TSOME: {
			const start = bh.movableFeasts.abiyTsome?.ethiopian;
			const end = bh.movableFeasts.siklet?.ethiopian;
			if (start && end) return {
				start,
				end
			};
			return null;
		}
		case FastingKeys.TSOME_HAWARYAT: {
			const start = bh.movableFeasts.tsomeHawaryat?.ethiopian;
			const end = {
				year: ethiopianYear,
				month: 11,
				day: 4
			};
			if (start) return {
				start,
				end
			};
			return null;
		}
		case FastingKeys.NINEVEH: {
			const start = bh.movableFeasts.nineveh?.ethiopian;
			if (start) return {
				start,
				end: addDays(start, 2)
			};
			return null;
		}
		case FastingKeys.TSOME_NEBIYAT: return {
			start: {
				year: ethiopianYear,
				month: 3,
				day: 15
			},
			end: {
				year: ethiopianYear,
				month: 4,
				day: 28
			}
		};
		case FastingKeys.FILSETA: return {
			start: {
				year: ethiopianYear,
				month: 12,
				day: 1
			},
			end: {
				year: ethiopianYear,
				month: 12,
				day: 14
			}
		};
		case FastingKeys.RAMADAN: {
			const ranges = findHijriMonthRanges(ethiopianYear, 9);
			return ranges.length > 0 ? ranges[0] : null;
		}
		default: return null;
	}
}
__name(getFastingPeriod, "getFastingPeriod");
function getFastingInfo(fastKey, ethiopianYear, options = {}) {
	validateNumericInputs("getFastingInfo", { ethiopianYear });
	const { lang = "amharic" } = options;
	const info = fastingInfo[fastKey];
	if (!info) return null;
	const name = info?.name?.[lang] || info?.name?.english;
	const description = info?.description?.[lang] || info?.description?.english;
	if (fastKey === FastingKeys.TSOME_DIHENET) return {
		key: fastKey,
		name,
		description,
		tags: info.tags,
		period: null
	};
	const period = getFastingPeriod(fastKey, ethiopianYear);
	if (!period) return null;
	return {
		key: fastKey,
		name,
		description,
		tags: info.tags,
		period
	};
}
__name(getFastingInfo, "getFastingInfo");
function isTsomeDihnetFastDay(etDate) {
	validateEthiopianDateObject(etDate, "isTsomeDihnetFastDay", "etDate");
	const weekday = getWeekday(etDate);
	if (!(weekday === 3 || weekday === 5)) return false;
	const bh = getBahireHasab(etDate.year);
	const fasika = bh?.movableFeasts?.fasika?.ethiopian;
	const paraclete = bh?.movableFeasts?.paraclete?.ethiopian;
	if (!fasika || !paraclete) return true;
	return !(diffInDays(etDate, fasika) >= 1 && diffInDays(etDate, paraclete) <= 0);
}
__name(isTsomeDihnetFastDay, "isTsomeDihnetFastDay");
function getFastingDays(fastKey, year, month) {
	validateNumericInputs("getFastingDays", {
		year,
		month
	});
	const daysInMonth = getEthiopianDaysInMonth(year, month);
	if (fastKey === FastingKeys.TSOME_DIHENET) {
		const out = [];
		for (let d = 1; d <= daysInMonth; d++) if (isTsomeDihnetFastDay({
			year,
			month,
			day: d
		})) out.push(d);
		return out;
	}
	const period = getFastingPeriod(fastKey, year);
	if (!period) return [];
	const startYearMonth = {
		y: period.start.year,
		m: period.start.month
	};
	const endYearMonth = {
		y: period.end.year,
		m: period.end.month
	};
	const before = year < startYearMonth.y || year === startYearMonth.y && month < startYearMonth.m;
	const after = year > endYearMonth.y || year === endYearMonth.y && month > endYearMonth.m;
	if (before || after) return [];
	const startDay = year === period.start.year && month === period.start.month ? period.start.day : 1;
	const endDay = year === period.end.year && month === period.end.month ? period.end.day : daysInMonth;
	const result = [];
	for (let d = startDay; d <= endDay; d++) result.push(d);
	return result;
}
__name(getFastingDays, "getFastingDays");
var index_default = Kenat;
/**
* ethiopianNumberConverter.js
*
* Converts Arabic numerals (natural numbers) to their equivalent Ethiopic numerals.
* Supports numbers from 1 up to 99999999.
* 
* Example:
*   toGeez(1);     // '፩'
*   toGeez(30);    // '፴'
*   toGeez(123);   // '፻፳፫'
*   toGeez(10000); // '፼'
* 
* @author Melaku Demeke
* @license MIT
*/
// src/lib/ethiopianCalendar.ts
var MS_PER_DAY$3 = 864e5;
function startOfDayMs$1(d) {
	return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}
function toEthiopianDate(input = /* @__PURE__ */ new Date()) {
	const d = input instanceof Date ? input : new Date(input);
	return toEC(d.getFullYear(), d.getMonth() + 1, d.getDate());
}
function toGregorianJsDate(ethYear, ethMonth, ethDay) {
	const gc = toGC(ethYear, ethMonth, ethDay);
	return new Date(gc.year, gc.month - 1, gc.day);
}
function getEthiopianMonthName(month, lang = "english") {
	return (lang === "amharic" ? monthNames.amharic : monthNames.english)[month - 1] ?? `Month ${month}`;
}
function formatEthiopianDate(input = /* @__PURE__ */ new Date(), options = {}) {
	const { lang = "english", showWeekday = false, useGeez = false } = options;
	const d = input instanceof Date ? input : new Date(input);
	try {
		return new index_default(d).format({
			calendar: "ethiopian",
			lang,
			showWeekday,
			useGeez: lang === "amharic" ? useGeez : false
		});
	} catch {
		const ec = toEthiopianDate(d);
		return `${getEthiopianMonthName(ec.month, lang)} ${ec.day}, ${ec.year}`;
	}
}
function formatEthiopianShort(input = /* @__PURE__ */ new Date(), lang = "english") {
	const ec = toEthiopianDate(input);
	return `${getEthiopianMonthName(ec.month, lang)} ${ec.day}, ${ec.year}`;
}
function formatIsoDateDual(isoDate) {
	const parts = isoDate.split("-").map(Number);
	if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return isoDate;
	const [y, m, d] = parts;
	const ec = toEC(y, m, d);
	return `${getEthiopianMonthName(ec.month, "english")} ${ec.day}, ${ec.year} EC`;
}
function toIsoYmd(d) {
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function getEthiopianMonthGregorianBounds(ethYear, ethMonth) {
	const maxDay = ethMonth === 13 ? ethYear % 4 === 3 ? 6 : 5 : 30;
	const startGc = toGC(ethYear, ethMonth, 1);
	const endGc = toGC(ethYear, ethMonth, maxDay);
	return {
		start: `${startGc.year}-${String(startGc.month).padStart(2, "0")}-${String(startGc.day).padStart(2, "0")}`,
		end: `${endGc.year}-${String(endGc.month).padStart(2, "0")}-${String(endGc.day).padStart(2, "0")}`,
		label: `${getEthiopianMonthName(ethMonth, "english")} ${ethYear} EC`
	};
}
function getEthiopianMonthCalendar(year, month, options = {}) {
	const { lang = "english", useGeez = false, weekStart = 1 } = options;
	const grid = MonthGrid.create({
		year,
		month,
		weekdayLang: lang,
		useGeez: false,
		weekStart
	});
	const days = grid.days.map((cell) => {
		if (!cell) return null;
		const ecDay = Number(cell.ethiopian.day);
		const ecMonth = Number(cell.ethiopian.month);
		const ecYear = Number(cell.ethiopian.year);
		const holidays = cell.holidays.map((h) => ({
			key: h.key,
			name: h.name ?? h.key,
			description: h.description ?? "",
			tags: h.tags ?? []
		}));
		return {
			ethiopian: {
				year: ecYear,
				month: ecMonth,
				day: ecDay
			},
			ethiopianDisplayDay: useGeez ? safeGeez(ecDay) : String(ecDay),
			gregorian: cell.gregorian,
			weekday: cell.weekday,
			weekdayName: cell.weekdayName,
			isToday: cell.isToday,
			holidays
		};
	});
	return {
		year,
		yearDisplay: useGeez ? safeGeez(year) : String(year),
		month,
		monthName: getEthiopianMonthName(month, lang),
		headers: grid.headers,
		days
	};
}
function safeGeez(num) {
	try {
		return toGeez(num);
	} catch {
		return String(num);
	}
}
function getHolidaysInGregorianYearOrUpcoming(fromDate = /* @__PURE__ */ new Date(), withinDays = 90, lang = "english") {
	const todayStart = startOfDayMs$1(fromDate);
	const currentEc = toEthiopianDate(fromDate);
	const years = [currentEc.year, currentEc.year + 1];
	const seen = /* @__PURE__ */ new Set();
	const upcoming = [];
	years.forEach((ethYear) => {
		let holidays = [];
		try {
			holidays = getHolidaysForYear(ethYear, { lang });
		} catch {
			holidays = [];
		}
		holidays.forEach((h) => {
			const gc = h.gregorian ?? toGC(h.ethiopian.year, h.ethiopian.month, h.ethiopian.day);
			const gcMs = new Date(gc.year, gc.month - 1, gc.day).getTime();
			const diffDays = Math.round((gcMs - todayStart) / MS_PER_DAY$3);
			const uniqueKey = `${h.key}-${h.ethiopian.year}-${h.ethiopian.month}-${h.ethiopian.day}`;
			if (diffDays >= 0 && diffDays <= withinDays && !seen.has(uniqueKey)) {
				seen.add(uniqueKey);
				upcoming.push({
					key: h.key,
					name: h.name ?? h.key,
					description: h.description ?? "",
					tags: h.tags ?? [],
					ethiopian: h.ethiopian,
					gregorian: gc,
					daysUntil: diffDays,
					isToday: diffDays === 0
				});
			}
		});
	});
	return upcoming.sort((a, b) => a.daysUntil - b.daysUntil);
}
function buildHolidayWish(holidayName, contactName, tag, lang = "english") {
	const firstName = contactName.split(/\s+/)[0] || contactName;
	const cleanTag = (tag ?? "").toLowerCase();
	if (lang === "amharic") {
		if (cleanTag === "family") return `መልካም ${holidayName} ${firstName}! ለእርስዎና ለመላው ቤተሰብ ሰላም፣ ጤናና ደስታን እመኛለሁ።`;
		if (cleanTag === "coworkers" || cleanTag === "work" || cleanTag === "business") return `መልካም ${holidayName} ${firstName}! መልካም በዓልና የስራ ስኬት እመኝልዎታለሁ።`;
		return `መልካም ${holidayName} ${firstName}! በዓሉን በሰላም፣ በጤናና በደስታ እንዲያሳልፉ እመኛለሁ።`;
	}
	if (cleanTag === "family") return `Melkam ${holidayName}, ${firstName}! Wishing you and our whole family peace, health, and joy.`;
	if (cleanTag === "coworkers" || cleanTag === "work" || cleanTag === "business") return `Happy ${holidayName}, ${firstName}! Wishing you a joyful celebration and continued success.`;
	return `Melkam ${holidayName}, ${firstName}! Wishing you a wonderful celebration filled with peace and happiness.`;
}
function buildBirthdayWish(contactName, eventTitle = "Birthday", tag, lang = "english") {
	const firstName = contactName.split(/\s+/)[0] || contactName;
	const lowerEvent = eventTitle.toLowerCase();
	const cleanTag = (tag ?? "").toLowerCase();
	if (lang === "amharic") {
		if (lowerEvent === "birthday" || lowerEvent.includes("birthday") || eventTitle.includes("ልደት")) {
			if (cleanTag === "family") return `መልካም ልደት ${firstName}! ረጅም ዕድሜ፣ ጤናና ደስታ ይብዛልህ።`;
			if (cleanTag === "coworkers" || cleanTag === "work" || cleanTag === "business") return `መልካም ልደት ${firstName}! መልካም አመት፣ ጤናና ስኬት እመኝልዎታለሁ።`;
			return `መልካም ልደት ${firstName}! ዘመንህ በደስታና በጤና የተሞላ ይሁን።`;
		}
		return `መልካም ${eventTitle} ${firstName}! ሁልጊዜ ሰላምና ደስታ ይከተልዎት።`;
	}
	if (lowerEvent === "birthday" || lowerEvent.includes("birthday")) {
		if (cleanTag === "family") return `Melkam Lidet, ${firstName}! Wishing you abundant health, joy, and blessings on your birthday.`;
		if (cleanTag === "coworkers" || cleanTag === "work" || cleanTag === "business") return `Happy Birthday, ${firstName}! Wishing you a great year ahead filled with success and good health.`;
		return `Happy Birthday, ${firstName}! Wishing you an amazing year ahead filled with joy and laughter.`;
	}
	return `Warm wishes on your ${eventTitle}, ${firstName}! Wishing you all the best today and always.`;
}
var OTHER_WISH_PRESETS = [
	{
		key: "greeting",
		label: "Warm Greeting",
		occasionEn: "Warm Greetings",
		occasionAm: "ሰላምታ",
		english: "Selam {name}! Wishing you peace, good health, and a wonderful day ahead.",
		amharic: "ሰላም {name}! ዛሬ መልካም ቀን፣ ጤናና ደስታ እንዲሆንልዎት እመኛለሁ።"
	},
	{
		key: "checkin",
		label: "Check-in",
		occasionEn: "Check-in",
		occasionAm: "ሰላምታ",
		english: "Hey {name}, just checking in to say hello and hope you are doing well!",
		amharic: "ሰላም {name}፣ እንዴት ነዎት? ሁሉም ነገር ደህና ነው? ትንሽ ልጠይቅዎት ብዬ ነው።"
	},
	{
		key: "thanks",
		label: "Thank You",
		occasionEn: "Thank You",
		occasionAm: "ምስጋና",
		english: "Thank you so much, {name}! Truly appreciate your kindness and support.",
		amharic: "እጅግ በጣም አመሰግናለሁ {name}! ለመልካምነትዎና ለድጋፍዎ ሁሉ ምስጋናዬ የላቀ ነው።"
	},
	{
		key: "congrats",
		label: "Congrats",
		occasionEn: "Congratulations",
		occasionAm: "እንኳን ደስ ያለዎት",
		english: "Congratulations, {name}! Wishing you continued success and happiness.",
		amharic: "እንኳን ደስ ያለዎት {name}! ሁልጊዜ ስኬትና ደስታ እንዲከተልዎት እመኛለሁ።"
	},
	{
		key: "getwell",
		label: "Get Well",
		occasionEn: "Get Well Soon",
		occasionAm: "ፈጣን ፈውስ",
		english: "Wishing you a quick and full recovery, {name}. Take good care of yourself!",
		amharic: "{name} ፈጣን ፈውስና ሙሉ ጤንነት እመኝልዎታለሁ። እራስዎን ይጠብቁ።"
	},
	{
		key: "custom",
		label: "Custom",
		occasionEn: "Special Day",
		occasionAm: "መልካም ምኞት",
		english: "Warm wishes for {occasion}, {name}! Wishing you all the very best today and always.",
		amharic: "መልካም {occasion} {name}! ሁልጊዜ ሰላም፣ ጤናና ደስታ ይብዛልዎት።"
	}
];
function getOtherWishTemplate(presetKey = "greeting", lang = "english", tag) {
	const cleanTag = (tag ?? "").toLowerCase();
	if (presetKey === "checkin" && (cleanTag === "business" || cleanTag === "work" || cleanTag === "coworkers")) return getBusinessReconnectTemplate(lang);
	const found = OTHER_WISH_PRESETS.find((p) => p.key === presetKey) ?? OTHER_WISH_PRESETS[0];
	return lang === "amharic" ? found.amharic : found.english;
}
function getBusinessReconnectTemplate(lang = "english") {
	if (lang === "amharic") return "ሰላም {name}፣ እንዴት ነዎት? ሁሉም ነገር ደህና ነው? የሚያስፈልግዎት ነገር ካለ ያሳውቁኝ።";
	return "Hello {name}, just checking in. Do you need anything?";
}
function getDefaultWishTemplate({ occasionType, tag, lang = "english", otherPreset = "greeting" }) {
	const cleanTag = (tag ?? "").toLowerCase();
	if (occasionType === "reconnect") {
		if (cleanTag === "business" || cleanTag === "work" || cleanTag === "coworkers") return getBusinessReconnectTemplate(lang);
		if (lang === "amharic") return "ሰላም {name}፣ ቆየን ከተገናኘን! እንዴት ነህ/ነሽ? ትንሽ ልጠይቅህ ብዬ ነው።";
		return "Hey {name}, it has been a while! Just checking in to say hello and hope you are doing well.";
	}
	if (occasionType === "other") return getOtherWishTemplate(otherPreset, lang, tag);
	if (occasionType === "birthday") {
		if (lang === "amharic") {
			if (cleanTag === "family") return "መልካም {occasion} {name}! ረጅም ዕድሜ፣ ጤናና ደስታ ይብዛልህ።";
			return "መልካም {occasion} {name}! አዲሱ አመት የጤና፣ የሰላምና የስኬት ይሁንልህ።";
		}
		if (cleanTag === "family") return "Melkam {occasion}, {name}! Wishing you abundant health, joy, and blessings today.";
		return "Happy {occasion}, {name}! Wishing you an amazing year ahead filled with joy and good health.";
	}
	if (lang === "amharic") {
		if (cleanTag === "family") return "መልካም {occasion} {name}! ለእርስዎና ለመላው ቤተሰብ ሰላም፣ ጤናና ደስታን እመኛለሁ።";
		return "መልካም {occasion} {name}! በዓሉን በሰላም፣ በጤናና በደስታ እንዲያሳልፉ እመኛለሁ።";
	}
	if (cleanTag === "family") return "Melkam {occasion}, {name}! Wishing you and our whole family peace, health, and joy.";
	if (cleanTag === "coworkers" || cleanTag === "work" || cleanTag === "business") return "Happy {occasion}, {name}! Wishing you a joyful celebration and continued success.";
	return "Melkam {occasion}, {name}! Wishing you a wonderful celebration filled with peace and happiness.";
}
function resolveWishTemplatePlaceholders(template, { name, occasion }) {
	const cleanName = name.trim() || "Friend";
	const cleanOccasion = occasion.trim() || "Celebration";
	return template.replace(/\{name\}/gi, cleanName).replace(/\{occasion\}/gi, cleanOccasion);
}
// src/lib/i18n.ts
var UI_LANG_STORAGE_KEY = "ca_eth_ui_lang_v1";
var UI_STRINGS_EN = {
	"nav.calls": "Calls",
	"nav.analytics": "Analytics",
	"nav.usage": "Usage",
	"nav.calendar": "Calendar",
	"nav.settings": "Settings",
	"nav.admin": "Admin",
	"common.loadingView": "Loading view...",
	"common.all": "All",
	"common.save": "Save",
	"common.cancel": "Cancel",
	"common.close": "Close",
	"common.dismiss": "Dismiss",
	"common.reply": "Reply",
	"common.export": "Export",
	"common.sync": "Sync",
	"common.syncing": "Syncing...",
	"common.refresh": "Refresh",
	"common.search": "Search",
	"common.today": "Today",
	"common.yesterday": "Yesterday",
	"common.days7": "7 Days",
	"common.days30": "30 Days",
	"common.english": "English",
	"common.amharic": "አማርኛ",
	"common.exitToast": "Press back again to exit",
	"common.offlineSyncNotice": "You're offline. Connect to sync & check updates.",
	"onboarding.eyebrow": "Built for Ethiopia · Dual-SIM · 13-Month Calendar",
	"onboarding.headlinePrefix": "Every call, Birr & callback — ",
	"onboarding.headlineAccent": "under control.",
	"onboarding.subtitle": "Track Ethio Telecom & Safaricom costs, spot unreturned missed calls, stay close to contacts, and follow the Ethiopian calendar — privately on your device.",
	"onboarding.ctaSignIn": "Sign In",
	"onboarding.ctaCreate": "Create Account",
	"onboarding.ctaGuest": "Try Guest Preview",
	"onboarding.privacyBadge": "Private by design · Call logs stay on your device",
	"onboarding.langLabel": "App language",
	"welcome.goodMorning": "Good morning",
	"welcome.goodAfternoon": "Good afternoon",
	"welcome.goodEvening": "Good evening",
	"welcome.selamPrefix": "Selam",
	"welcome.callsLabel": "{count} calls",
	"welcome.contactsLabel": "{count} contacts",
	"welcome.callbacksDue": "{count} callback due",
	"welcome.callbacksDuePlural": "{count} callbacks due",
	"welcome.emptyHint": "Sync calls or import a file to get started",
	"welcome.syncPhone": "Sync Phone",
	"welcome.importFile": "Import File",
	"welcome.todayWord": "today",
	"welcome.inDays": "in {days}d",
	"calls.title": "Calls",
	"calls.searchPlaceholder": "Search name, number, notes...",
	"calls.filterAll": "All",
	"calls.filterIncoming": "Incoming",
	"calls.filterOutgoing": "Outgoing",
	"calls.filterMissed": "Missed",
	"calls.filterUnreturned": "Unreturned",
	"calls.unreturnedTitle": "Unreturned Missed Calls",
	"calls.syncCalls": "Sync Phone",
	"calls.importCalls": "Import",
	"calls.noCallsTitle": "No call history yet",
	"calls.noCallsBody": "Sync your Android call log or import a CSV / JSON backup to see insights.",
	"calls.noMatchesTitle": "No matching calls",
	"calls.noMatchesBody": "Try adjusting your search or filter chips.",
	"analytics.title": "Analytics",
	"analytics.subtitle": "Call patterns, spend & top contacts",
	"analytics.wrapped": "Wrapped",
	"analytics.tabOverview": "Overview",
	"analytics.tabContacts": "Contacts",
	"analytics.tabInsights": "Insights",
	"analytics.totalCalls": "Total Calls",
	"analytics.talkTime": "Talk Time",
	"analytics.estCost": "Est. Cost",
	"analytics.answerRate": "Answer Rate",
	"analytics.workReportTitle": "Work Mode Report",
	"analytics.workReportSubtitle": "Separate business calls, spend & unreturned leads",
	"analytics.workPdf": "Work Expense PDF",
	"usage.title": "SIM Usage & Carrier",
	"usage.subtitle": "Ethio Telecom (09x) & Safaricom (07x)",
	"usage.tabSim": "SIM Usage",
	"usage.tabBundles": "Bundles",
	"usage.tabUssd": "USSD",
	"usage.workModeTitle": "Work vs Personal SIM Mode",
	"usage.workModeSubtitle": "Assign each SIM as Personal, Work, or Mixed",
	"usage.prefixSplitTitle": "30-Day Outgoing Prefix Split",
	"usage.bundleAlertTitle": "Voice Bundle Alert",
	"usage.presetAll": "All",
	"usage.presetEtc": "ETC 09x",
	"usage.presetSfc": "SFC 07x",
	"settings.title": "Settings",
	"settings.searchPlaceholder": "Search settings (theme, SIM, PIN, backup, language...)",
	"settings.uiLanguageTitle": "App Interface Language",
	"settings.uiLanguageHint": "Switch navigation, Calls, Analytics, Usage & Home Widget between English and Amharic.",
	"settings.sectionAppearance": "Appearance, Theme & Font Size",
	"settings.sectionSecurity": "App Lock (Fingerprint & PIN)",
	"settings.sectionSimTariffs": "SIM Labels, Tariffs & Monthly Budget",
	"settings.sectionReminders": "Reminders, Alerts & Reconnect Goal",
	"settings.sectionCalendar": "Ethiopian Calendar & Language",
	"settings.sectionBackup": "Contacts & Call History Backup",
	"settings.sectionAbout": "About App, Help Bot & Support",
	"widget.cardTitle": "Android Home-Screen Widget",
	"widget.cardSubtitle": "Ethiopian Date, Unreturned Missed Calls & Voice Bundle at a glance",
	"widget.addToHome": "Add to Home Screen",
	"widget.addedCount": "{count} active on home screen",
	"widget.androidHint": "Long-press your Android home screen -> Widgets -> Call Analyzer - ETH.",
	"widget.missedLabel": "Missed",
	"widget.bundleLabel": "Voice Bundle",
	"widget.noBundle": "No bundle",
	"widget.expired": "Expired",
	"widget.minLeft": "{min}m left",
	"widget.allClear": "All clear"
};
var UI_STRINGS = {
	en: UI_STRINGS_EN,
	am: {
		"nav.calls": "ጥሪዎች",
		"nav.analytics": "ትንታኔ",
		"nav.usage": "አጠቃቀም",
		"nav.calendar": "ቀን መቁጠሪያ",
		"nav.settings": "ቅንብሮች",
		"nav.admin": "አስተዳዳሪ",
		"common.loadingView": "በመጫን ላይ...",
		"common.all": "ሁሉም",
		"common.save": "አስቀምጥ",
		"common.cancel": "ሰርዝ",
		"common.close": "ዝጋ",
		"common.dismiss": "አስወግድ",
		"common.reply": "መልስ",
		"common.export": "ላክ",
		"common.sync": "አስምር",
		"common.syncing": "በማስመር ላይ...",
		"common.refresh": "አድስ",
		"common.search": "ፈልግ",
		"common.today": "ዛሬ",
		"common.yesterday": "ትናንት",
		"common.days7": "7 ቀን",
		"common.days30": "30 ቀን",
		"common.english": "English",
		"common.amharic": "አማርኛ",
		"common.exitToast": "ለመውጣት እንደገና ተመለስን ይጫኑ",
		"common.offlineSyncNotice": "ከመስመር ውጭ ነዎት። ለማስመር ኢንተርኔት ያገናኙ።",
		"onboarding.eyebrow": "ለኢትዮጵያ የተሰራ · ባለሁለት SIM · 13 ወር ቀን መቁጠሪያ",
		"onboarding.headlinePrefix": "እያንዳንዱ ጥሪ፣ ብር እና መልሶ መደወያ — ",
		"onboarding.headlineAccent": "በእጅዎ ቁጥጥር።",
		"onboarding.subtitle": "የኢትዮ ቴሌኮም እና ሳፋሪኮም ወጪዎችን ይከታተሉ፣ ያልተመለሱ ጥሪዎችን ይለዩ፣ ከወዳጆችዎ ጋር ይገናኙ እና የኢትዮጵያ ቀን መቁጠሪያን ይከተሉ — ሙሉ በሙሉ በስልክዎ ላይ።",
		"onboarding.ctaSignIn": "ግባ",
		"onboarding.ctaCreate": "መለያ ፍጠር",
		"onboarding.ctaGuest": "በእንግዳ ይሞክሩ",
		"onboarding.privacyBadge": "ግላዊነት የተጠበቀ · የጥሪ ታሪክ በስልክዎ ላይ ይቀመጣል",
		"onboarding.langLabel": "የመተግበሪያ ቋንቋ",
		"welcome.goodMorning": "እንደምን አደሩ",
		"welcome.goodAfternoon": "እንደምን ዋሉ",
		"welcome.goodEvening": "እንደምን አመሹ",
		"welcome.selamPrefix": "ሰላም",
		"welcome.callsLabel": "{count} ጥሪዎች",
		"welcome.contactsLabel": "{count} እውቂያዎች",
		"welcome.callbacksDue": "{count} ያልተመለሰ ጥሪ",
		"welcome.callbacksDuePlural": "{count} ያልተመለሱ ጥሪዎች",
		"welcome.emptyHint": "ለመጀመር ጥሪዎችን ያስምሩ ወይም ፋይል ያስገቡ",
		"welcome.syncPhone": "ስልክ አስምር",
		"welcome.importFile": "ፋይል አስገባ",
		"welcome.todayWord": "ዛሬ",
		"welcome.inDays": "በ{days} ቀን",
		"calls.title": "ጥሪዎች",
		"calls.searchPlaceholder": "ስም፣ ቁጥር ወይም ማስታወሻ ፈልግ...",
		"calls.filterAll": "ሁሉም",
		"calls.filterIncoming": "ገቢ",
		"calls.filterOutgoing": "ወጪ",
		"calls.filterMissed": "ያልተነሳ",
		"calls.filterUnreturned": "ያልተመለሱ",
		"calls.unreturnedTitle": "ያልተመለሱ ጥሪዎች",
		"calls.syncCalls": "ስልክ አስምር",
		"calls.importCalls": "አስገባ",
		"calls.noCallsTitle": "ገና የጥሪ ታሪክ የለም",
		"calls.noCallsBody": "ትንታኔ ለማየት የስልክዎን ጥሪ ታሪክ ያስምሩ ወይም CSV / JSON ፋይል ያስገቡ።",
		"calls.noMatchesTitle": "ምንም የሚዛመድ ጥሪ የለም",
		"calls.noMatchesBody": "የፍለጋ ቃልዎን ወይም ማጣሪያውን ይቀይሩ።",
		"analytics.title": "ትንታኔ",
		"analytics.subtitle": "የጥሪ ዘይቤ፣ ወጪ እና ዋና እውቂያዎች",
		"analytics.wrapped": "ወርሃዊ",
		"analytics.tabOverview": "አጠቃላይ",
		"analytics.tabContacts": "እውቂያዎች",
		"analytics.tabInsights": "ግንዛቤ",
		"analytics.totalCalls": "ጠቅላላ ጥሪ",
		"analytics.talkTime": "የንግግር ጊዜ",
		"analytics.estCost": "ግምታዊ ወጪ",
		"analytics.answerRate": "የመመለስ መጠን",
		"analytics.workReportTitle": "የስራ ጥሪ ሪፖርት",
		"analytics.workReportSubtitle": "የስራ ጥሪዎችን፣ ወጪን እና ያልተመለሱ ደንበኞችን ይለዩ",
		"analytics.workPdf": "የስራ ወጪ PDF",
		"usage.title": "SIM አጠቃቀም",
		"usage.subtitle": "ኢትዮ ቴሌኮም (09x) እና ሳፋሪኮም (07x)",
		"usage.tabSim": "SIM አጠቃቀም",
		"usage.tabBundles": "ጥቅሎች",
		"usage.tabUssd": "USSD ኮዶች",
		"usage.workModeTitle": "የስራ እና የግል SIM ሁኔታ",
		"usage.workModeSubtitle": "እያንዳንዱን SIM የግል፣ የስራ ወይም የተቀላቀለ ይመድቡ",
		"usage.prefixSplitTitle": "የ30 ቀን ወጪ ጥሪ ክፍፍል",
		"usage.bundleAlertTitle": "የድምጽ ጥቅል ማንቂያ",
		"usage.presetAll": "ሁሉም",
		"usage.presetEtc": "ETC 09x",
		"usage.presetSfc": "SFC 07x",
		"settings.title": "ቅንብሮች",
		"settings.searchPlaceholder": "ቅንብሮችን ፈልግ (ገጽታ፣ SIM፣ PIN፣ ቋንቋ...)",
		"settings.uiLanguageTitle": "የመተግበሪያ ቋንቋ",
		"settings.uiLanguageHint": "አሰሳ፣ ጥሪዎች፣ ትንታኔ፣ አጠቃቀም እና የመነሻ ዊጀትን በእንግሊዝኛ እና በአማርኛ ይቀይሩ።",
		"settings.sectionAppearance": "ገጽታ፣ ብርሃን እና የፊደል መጠን",
		"settings.sectionSecurity": "የመተግበሪያ መቆለፊያ (ጣት አሻራ እና PIN)",
		"settings.sectionSimTariffs": "የSIM ስያሜ፣ ታሪፍ እና ወርሃዊ በጀት",
		"settings.sectionReminders": "ማስታወሻዎች፣ ማንቂያዎች እና ግብ",
		"settings.sectionCalendar": "የኢትዮጵያ ቀን መቁጠሪያ እና ቋንቋ",
		"settings.sectionBackup": "የእውቂያ እና የጥሪ ታሪክ ምትኬ",
		"settings.sectionAbout": "ስለ መተግበሪያው፣ እገዛ እና ድጋፍ",
		"widget.cardTitle": "የአንድሮይድ መነሻ ገጽ ዊጀት",
		"widget.cardSubtitle": "የዛሬ የኢትዮጵያ ቀን፣ ያልተመለሱ ጥሪዎች እና ቀሪ የድምጽ ጥቅል በጨረፍታ",
		"widget.addToHome": "ወደ መነሻ ገጽ ጨምር",
		"widget.addedCount": "{count} ዊጀት በመነሻ ገጽ ላይ ንቁ ነው",
		"widget.androidHint": "መነሻ ገጽዎን ረዘም ላለ ጊዜ ይጫኑ -> Widgets -> Call Analyzer - ETH።",
		"widget.missedLabel": "ያልተመለሱ",
		"widget.bundleLabel": "የድምጽ ጥቅል",
		"widget.noBundle": "ጥቅል የለም",
		"widget.expired": "ጊዜው አልፏል",
		"widget.minLeft": "{min} ደቂቃ ቀሪ",
		"widget.allClear": "ሁሉም ተመልሷል"
	}
};
function loadUiLang() {
	if (typeof window === "undefined") return "en";
	try {
		return window.localStorage.getItem("ca_eth_ui_lang_v1") === "am" ? "am" : "en";
	} catch {
		return "en";
	}
}
function saveUiLang(lang) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(UI_LANG_STORAGE_KEY, lang);
	} catch {}
}
function uiLangToCalendarLang(lang) {
	return lang === "am" ? "amharic" : "english";
}
function translateUi(lang, key, vars) {
	let template = (UI_STRINGS[lang] ?? UI_STRINGS_EN)[key] ?? UI_STRINGS_EN[key] ?? key;
	if (vars) for (const [k, v] of Object.entries(vars)) template = template.split(`{${k}}`).join(String(v));
	return template;
}
// src/lib/format.ts
var AVATAR_COLORS = [
	"#08246B",
	"#FF6A00",
	"#2F7FDB",
	"#D49A1F",
	"#2F9E8F",
	"#C15BA5",
	"#6FA832",
	"#5A6B8C"
];
function formatDuration(seconds) {
	const whole = Math.max(0, Math.round(seconds));
	if (whole === 0) return "0s";
	const hours = Math.floor(whole / 3600);
	const mins = Math.floor(whole % 3600 / 60);
	const secs = whole % 60;
	if (hours > 0) return `${hours}h ${mins}m`;
	if (mins > 0) return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
	return `${secs}s`;
}
function formatTime(timestamp) {
	return new Date(timestamp).toLocaleTimeString([], {
		hour: "2-digit",
		minute: "2-digit"
	});
}
function formatDateTime(timestamp) {
	return new Date(timestamp).toLocaleString([], {
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function dayKey(timestamp) {
	const d = new Date(timestamp);
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function dayLabel(timestamp, now = /* @__PURE__ */ new Date()) {
	const key = dayKey(timestamp);
	if (key === dayKey(now.getTime())) return "Today";
	const yesterday = new Date(now);
	yesterday.setDate(now.getDate() - 1);
	if (key === dayKey(yesterday.getTime())) return "Yesterday";
	return new Date(timestamp).toLocaleDateString([], {
		weekday: "short",
		month: "short",
		day: "numeric"
	});
}
var cachedSegmenter;
function getGraphemeSegmenter() {
	if (cachedSegmenter !== void 0) return cachedSegmenter;
	try {
		const Seg = Intl.Segmenter;
		cachedSegmenter = Seg ? new Seg(void 0, { granularity: "grapheme" }) : null;
	} catch {
		cachedSegmenter = null;
	}
	return cachedSegmenter;
}
function splitGraphemes(input) {
	if (!input) return [];
	const segmenter = getGraphemeSegmenter();
	if (segmenter) return Array.from(segmenter.segment(input), (item) => item.segment);
	return Array.from(input);
}
function firstGraphemes(input, count) {
	return splitGraphemes(input).slice(0, count).join("");
}
var NON_NAME_LABELS = /* @__PURE__ */ new Set([
	"unknown",
	"unknown caller",
	"private",
	"private number",
	"withheld",
	"hidden",
	"hidden number",
	"no caller id",
	"no name",
	"anonymous",
	"voicemail"
]);
/**
* Returns true when `name` is blank, a generic unknown-caller placeholder,
* or just a phone number / short code (e.g. "+251941505775", "0911 22 33 44", "*804#").
*/
function isPhoneLikeName(name, number) {
	const trimmed = name?.trim() ?? "";
	if (!trimmed) return true;
	if (NON_NAME_LABELS.has(trimmed.toLowerCase())) return true;
	const cleanNumber = number?.trim() ?? "";
	if (cleanNumber) {
		if (trimmed === cleanNumber) return true;
		const nameDigits = trimmed.replace(/\D/g, "");
		const numDigits = cleanNumber.replace(/\D/g, "");
		if (nameDigits.length >= 4 && numDigits.length >= 4) {
			if (nameDigits === numDigits) return true;
			if (nameDigits.length >= 9 && numDigits.length >= 9 && nameDigits.slice(-9) === numDigits.slice(-9)) return true;
		}
	}
	if (trimmed.replace(/[\d\s+\-().*/#]+/g, "").length === 0 && /\d/.test(trimmed)) return true;
	return false;
}
function stripLeadingDecorations(word) {
	return word.replace(/^[^\p{L}\p{N}]+/u, "");
}
/**
* Computes 2-letter uppercase initials for named contacts (e.g. "Abel" -> "AB",
* "Abel Tesfaye" -> "AT"). Returns "" when the contact is phone-only so avatars
* render a clean User icon instead of "+2" or trailing digits.
*/
function initials(name, number) {
	if (isPhoneLikeName(name, number)) return "";
	const trimmed = name.trim();
	const parts = trimmed.split(/\s+/).map(stripLeadingDecorations).filter(Boolean);
	if (parts.length >= 2) {
		const pair = `${firstGraphemes(parts[0], 1)}${firstGraphemes(parts[1], 1)}`.toLocaleUpperCase();
		if (pair) return pair;
	}
	return firstGraphemes(parts[0] || trimmed, 2).toLocaleUpperCase();
}
function avatarColor(key) {
	let hash = 0;
	for (let i = 0; i < key.length; i += 1) hash = hash * 31 + key.charCodeAt(i) >>> 0;
	return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}
// src/lib/stats.ts
var MS_PER_DAY$2 = 864e5;
function filterByRange(calls, range, now = /* @__PURE__ */ new Date(), customRange = null) {
	if (range === "all") return calls;
	if (range === "today") {
		const startMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
		return calls.filter((call) => call.timestamp >= startMs);
	}
	if (range === "yesterday") {
		const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
		const yesterdayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1).getTime();
		return calls.filter((call) => call.timestamp >= yesterdayStart && call.timestamp < todayStart);
	}
	if (range === "custom") {
		if (!customRange || !customRange.start && !customRange.end) return calls;
		const startMs = customRange.start ? (/* @__PURE__ */ new Date(`${customRange.start}T00:00:00`)).getTime() : Number.NEGATIVE_INFINITY;
		const endMs = customRange.end ? (/* @__PURE__ */ new Date(`${customRange.end}T23:59:59.999`)).getTime() : Number.POSITIVE_INFINITY;
		return calls.filter((call) => call.timestamp >= startMs && call.timestamp <= endMs);
	}
	const days = range === "7d" ? 7 : range === "30d" ? 30 : range === "90d" ? 90 : 365;
	const cutoff = now.getTime() - days * MS_PER_DAY$2;
	return calls.filter((call) => call.timestamp >= cutoff);
}
function computeTotals(calls) {
	let totalDuration = 0;
	let incomingCount = 0;
	let incomingDuration = 0;
	let outgoingCount = 0;
	let outgoingDuration = 0;
	let missedCount = 0;
	const contacts = /* @__PURE__ */ new Set();
	calls.forEach((call) => {
		contacts.add(call.number);
		totalDuration += call.duration;
		if (call.direction === "incoming") {
			incomingCount += 1;
			incomingDuration += call.duration;
		} else if (call.direction === "outgoing") {
			outgoingCount += 1;
			outgoingDuration += call.duration;
		} else if (call.direction === "missed") missedCount += 1;
	});
	const answered = incomingCount + outgoingCount;
	return {
		totalCalls: calls.length,
		totalDuration,
		incomingCount,
		incomingDuration,
		outgoingCount,
		outgoingDuration,
		missedCount,
		avgDuration: answered > 0 ? Math.round(totalDuration / answered) : 0,
		uniqueContacts: contacts.size
	};
}
function dailyBuckets(calls) {
	const map = /* @__PURE__ */ new Map();
	[...calls].sort((a, b) => a.timestamp - b.timestamp).forEach((call) => {
		const key = dayKey(call.timestamp);
		let bucket = map.get(key);
		if (!bucket) {
			bucket = {
				key,
				label: new Date(call.timestamp).toLocaleDateString([], {
					month: "short",
					day: "numeric"
				}),
				count: 0,
				duration: 0,
				incoming: 0,
				outgoing: 0,
				missed: 0
			};
			map.set(key, bucket);
		}
		bucket.count += 1;
		bucket.duration += call.duration;
		if (call.direction === "incoming") bucket.incoming += 1;
		else if (call.direction === "outgoing") bucket.outgoing += 1;
		else if (call.direction === "missed") bucket.missed += 1;
	});
	return [...map.values()].slice(-14);
}
function resolvePersonIdentity(rawNumber, callName, contactProfiles) {
	if (isHiddenCallerNumber(rawNumber)) return {
		key: `__hidden__:${rawNumber.trim().toLowerCase()}`,
		name: callName?.trim() || rawNumber,
		normPhone: "",
		hidden: true
	};
	const normPhone = normaliseEthPhone(rawNumber) || rawNumber.trim();
	const savedName = (contactProfiles?.[normPhone])?.name?.trim() ?? "";
	const validSavedName = savedName && !isPhoneLikeName(savedName, rawNumber) ? savedName : "";
	const trimmedCallName = callName?.trim() ?? "";
	const validCallName = trimmedCallName && !isPhoneLikeName(trimmedCallName, rawNumber) ? trimmedCallName : "";
	const personName = validSavedName || validCallName;
	if (contactProfiles && personName) return {
		key: `person:${personName.toLowerCase()}`,
		name: personName,
		normPhone,
		hidden: false
	};
	return {
		key: `phone:${normPhone}`,
		name: savedName || trimmedCallName || rawNumber,
		normPhone,
		hidden: false
	};
}
function contactStats(calls, contactProfiles) {
	const map = /* @__PURE__ */ new Map();
	calls.forEach((call) => {
		const identity = contactProfiles ? resolvePersonIdentity(call.number, call.name, contactProfiles) : {
			key: call.number,
			name: call.name?.trim() || call.number,
			normPhone: normaliseEthPhone(call.number) || call.number.trim(),
			hidden: isHiddenCallerNumber(call.number)
		};
		let stat = map.get(identity.key);
		if (!stat) {
			const numberMap = /* @__PURE__ */ new Map();
			if (!identity.hidden && identity.normPhone) numberMap.set(identity.normPhone, call.number);
			stat = {
				number: call.number,
				name: identity.name,
				count: 0,
				duration: 0,
				incoming: 0,
				outgoing: 0,
				missed: 0,
				lastTimestamp: call.timestamp,
				calls: [],
				numberMap
			};
			map.set(identity.key, stat);
		} else {
			if (!identity.hidden && identity.normPhone && !stat.numberMap.has(identity.normPhone)) stat.numberMap.set(identity.normPhone, call.number);
			if (call.timestamp >= stat.lastTimestamp) {
				stat.lastTimestamp = call.timestamp;
				if (!identity.hidden) stat.number = call.number;
			}
			if ((stat.name === stat.number || isPhoneLikeName(stat.name, stat.number)) && identity.name && !isPhoneLikeName(identity.name, call.number)) stat.name = identity.name;
		}
		stat.count += 1;
		stat.duration += call.duration;
		if (call.direction === "incoming") stat.incoming += 1;
		else if (call.direction === "outgoing") stat.outgoing += 1;
		else if (call.direction === "missed") stat.missed += 1;
		stat.calls.push(call);
	});
	return [...map.values()].map(({ numberMap, ...item }) => {
		const numbers = [...numberMap.values()];
		return {
			...item,
			numbers: numbers.length > 0 ? numbers : [item.number],
			calls: [...item.calls].sort((a, b) => b.timestamp - a.timestamp)
		};
	});
}
function simStats(calls) {
	const map = /* @__PURE__ */ new Map();
	const ensure = (sim) => {
		if (!map.has(sim)) map.set(sim, {
			sim: sim === "SIM 1" || sim === "SIM 2" ? sim : "Unknown",
			count: 0,
			duration: 0,
			incoming: 0,
			outgoing: 0,
			missed: 0
		});
		return map.get(sim);
	};
	calls.forEach((call) => {
		const key = call.sim ?? "Unknown";
		const stat = ensure(key);
		stat.count += 1;
		stat.duration += call.duration;
		if (call.direction === "incoming") stat.incoming += 1;
		else if (call.direction === "outgoing") stat.outgoing += 1;
		else if (call.direction === "missed") stat.missed += 1;
	});
	if (!map.has("SIM 1")) ensure("SIM 1");
	if (!map.has("SIM 2")) ensure("SIM 2");
	return [
		"SIM 1",
		"SIM 2",
		"Unknown"
	].filter((sim) => map.has(sim) && (sim !== "Unknown" || map.get(sim).count > 0)).map((sim) => map.get(sim));
}
function busiestDay(calls) {
	const buckets = dailyBuckets(calls);
	if (buckets.length === 0) return null;
	return buckets.reduce((best, bucket) => bucket.count > best.count ? bucket : best);
}
function topByDuration(calls, contactProfiles) {
	const stats = contactStats(calls, contactProfiles);
	if (stats.length === 0) return null;
	return stats.reduce((best, stat) => stat.duration > best.duration ? stat : best);
}
function heatmapBuckets(calls) {
	const cells = [];
	for (let day = 0; day < 7; day += 1) for (let block = 0; block < 4; block += 1) cells.push({
		day,
		block,
		count: 0,
		duration: 0
	});
	calls.forEach((call) => {
		const d = new Date(call.timestamp);
		const day = d.getDay();
		const block = Math.floor(d.getHours() / 6);
		const cell = cells.find((c) => c.day === day && c.block === block);
		if (cell) {
			cell.count += 1;
			cell.duration += call.duration;
		}
	});
	return cells;
}
function durationTrends(calls, now = /* @__PURE__ */ new Date()) {
	const nowMs = now.getTime();
	const sevenDaysAgo = nowMs - 7 * MS_PER_DAY$2;
	const thirtyDaysAgo = nowMs - 30 * MS_PER_DAY$2;
	const withDuration = calls.filter((call) => call.duration > 0);
	const avg = (subset) => {
		const answered = subset.filter((c) => c.duration > 0);
		return answered.length > 0 ? Math.round(answered.reduce((sum, c) => sum + c.duration, 0) / answered.length) : 0;
	};
	const longest = withDuration.length > 0 ? withDuration.reduce((best, call) => call.duration > best.duration ? call : best) : null;
	return {
		avgAll: avg(calls),
		avg7d: avg(calls.filter((call) => call.timestamp >= sevenDaysAgo)),
		avg30d: avg(calls.filter((call) => call.timestamp >= thirtyDaysAgo)),
		longest: longest ? {
			name: longest.name?.trim() || longest.number,
			number: longest.number,
			duration: longest.duration,
			timestamp: longest.timestamp
		} : null
	};
}
function carrierStats(calls, tariffs) {
	const map = /* @__PURE__ */ new Map();
	calls.forEach((call) => {
		const carrier = detectCarrier(call.number);
		let stat = map.get(carrier);
		if (!stat) {
			stat = {
				carrier,
				count: 0,
				duration: 0,
				spendEtb: 0
			};
			map.set(carrier, stat);
		}
		stat.count += 1;
		stat.duration += call.duration;
		stat.spendEtb = Number((stat.spendEtb + estimateCallCostEtb(call, tariffs)).toFixed(2));
	});
	return [...map.values()].sort((a, b) => b.count - a.count);
}
function totalSpendEtb(calls, tariffs) {
	return Number(calls.reduce((sum, call) => sum + estimateCallCostEtb(call, tariffs), 0).toFixed(2));
}
function periodCallerKey(rawNumber) {
	if (isHiddenCallerNumber(rawNumber)) return `__hidden__:${rawNumber.trim().toLowerCase()}`;
	return normaliseEthPhone(rawNumber) || rawNumber.trim();
}
function computePeriodBreakdown(scopedCalls, allCalls = scopedCalls, contactProfiles) {
	const callerMap = /* @__PURE__ */ new Map();
	let longestCall = null;
	for (const call of scopedCalls) {
		if (call.duration > 0) {
			if (!longestCall || call.duration > longestCall.duration || call.duration === longestCall.duration && call.timestamp > longestCall.timestamp) longestCall = call;
		}
		const identity = contactProfiles ? resolvePersonIdentity(call.number, call.name, contactProfiles) : {
			key: periodCallerKey(call.number),
			name: call.name?.trim() || call.number,
			normPhone: periodCallerKey(call.number),
			hidden: isHiddenCallerNumber(call.number)
		};
		let entry = callerMap.get(identity.key);
		if (!entry) {
			const numberMap = /* @__PURE__ */ new Map();
			if (!identity.hidden && identity.normPhone) numberMap.set(identity.normPhone, call.number);
			entry = {
				key: identity.key,
				number: call.number,
				name: identity.name,
				count: 0,
				duration: 0,
				incoming: 0,
				outgoing: 0,
				missed: 0,
				lastTimestamp: call.timestamp,
				numberMap
			};
			callerMap.set(identity.key, entry);
		} else {
			if (!identity.hidden && identity.normPhone && !entry.numberMap.has(identity.normPhone)) entry.numberMap.set(identity.normPhone, call.number);
			if (call.timestamp >= entry.lastTimestamp) {
				entry.lastTimestamp = call.timestamp;
				if (!identity.hidden) entry.number = call.number;
			}
			if ((entry.name === entry.number || isPhoneLikeName(entry.name, entry.number) || !entry.name) && identity.name && !isPhoneLikeName(identity.name, call.number)) entry.name = identity.name;
		}
		entry.count += 1;
		if (call.duration > 0) entry.duration += call.duration;
		if (call.direction === "incoming") entry.incoming += 1;
		else if (call.direction === "outgoing") entry.outgoing += 1;
		else if (call.direction === "missed") entry.missed += 1;
	}
	const allCallers = [...callerMap.values()].map(({ numberMap, ...rest }) => {
		const numbers = [...numberMap.values()];
		return {
			...rest,
			numbers: numbers.length > 0 ? numbers : [rest.number]
		};
	});
	const namedOrDialable = allCallers.filter((c) => !isHiddenCallerNumber(c.number));
	const pool = namedOrDialable.length > 0 ? namedOrDialable : allCallers;
	const topCaller = [...pool].filter((c) => c.duration > 0).sort((a, b) => b.duration - a.duration || b.count - a.count || b.lastTimestamp - a.lastTimestamp)[0] ?? null;
	const mostCallers = [...pool].sort((a, b) => b.count - a.count || b.duration - a.duration || b.lastTimestamp - a.lastTimestamp);
	const latestConnectedByKey = /* @__PURE__ */ new Map();
	for (const call of allCalls) {
		if (isHiddenCallerNumber(call.number)) continue;
		if (call.direction === "outgoing" || call.direction === "incoming" && call.duration > 0) {
			const key = contactProfiles ? resolvePersonIdentity(call.number, call.name, contactProfiles).key : periodCallerKey(call.number);
			const prev = latestConnectedByKey.get(key) ?? 0;
			if (call.timestamp > prev) latestConnectedByKey.set(key, call.timestamp);
		}
	}
	const missedCalls = [...scopedCalls].filter((c) => c.direction === "missed").sort((a, b) => b.timestamp - a.timestamp).map((call) => {
		if (isHiddenCallerNumber(call.number)) return {
			call,
			returned: false
		};
		const key = contactProfiles ? resolvePersonIdentity(call.number, call.name, contactProfiles).key : periodCallerKey(call.number);
		return {
			call,
			returned: (latestConnectedByKey.get(key) ?? 0) > call.timestamp
		};
	});
	const unreturnedMissedCount = missedCalls.reduce((sum, item) => sum + (item.returned ? 0 : 1), 0);
	return {
		topCaller,
		longestCall,
		mostCallers,
		missedCalls,
		unreturnedMissedCount
	};
}
// src/lib/contacts.ts
var DEFAULT_RELATIONSHIP_TAGS = [
	"Family",
	"Friends",
	"Coworkers"
];
function mergeTagOptions(...sources) {
	const seen = /* @__PURE__ */ new Map();
	for (const src of sources) for (const raw of src) {
		const clean = typeof raw === "string" ? raw.trim() : "";
		if (!clean) continue;
		const key = clean.toLowerCase();
		if (!seen.has(key)) seen.set(key, clean);
	}
	return [...seen.values()];
}
var MS_PER_DAY$1 = 864e5;
function getContactKey(number) {
	return normaliseEthPhone(number) || number.trim();
}
function resolveLinkedContactPhones(primaryNumber, contacts, calls = [], resolvedNameHint) {
	const primaryKey = getContactKey(primaryNumber);
	if (!primaryKey) return [];
	const primaryProfile = contacts[primaryKey];
	const callNameForPrimary = calls.find((c) => getContactKey(c.number) === primaryKey && c.name?.trim() && !isPhoneLikeName(c.name, c.number))?.name?.trim() ?? "";
	const candidateName = (primaryProfile?.name?.trim() && !isPhoneLikeName(primaryProfile.name, primaryProfile.number) ? primaryProfile.name.trim() : "") || (resolvedNameHint?.trim() && !isPhoneLikeName(resolvedNameHint, primaryNumber) ? resolvedNameHint.trim() : "") || callNameForPrimary;
	const entries = [];
	const seenKeys = /* @__PURE__ */ new Set();
	const pushEntry = (key, number, profile) => {
		if (!key || seenKeys.has(key)) return;
		seenKeys.add(key);
		const displayNum = profile?.number?.trim() || number.trim() || key;
		entries.push({
			key,
			number: displayNum,
			profile,
			carrier: detectCarrier(displayNum)
		});
	};
	pushEntry(primaryKey, primaryProfile?.number || primaryNumber, primaryProfile);
	if (candidateName && !isPhoneLikeName(candidateName, primaryNumber)) {
		const lowerName = candidateName.toLowerCase();
		Object.values(contacts).forEach((profile) => {
			const key = profile.key || getContactKey(profile.number);
			const pName = profile.name?.trim() ?? "";
			if (pName.toLowerCase() === lowerName && !isPhoneLikeName(pName, profile.number)) pushEntry(key, profile.number, profile);
		});
		calls.forEach((call) => {
			if (isHiddenCallerNumber(call.number)) return;
			const cKey = getContactKey(call.number);
			if (!cKey || seenKeys.has(cKey)) return;
			const saved = contacts[cKey];
			const cName = saved?.name?.trim() || call.name?.trim() || "";
			if (cName.toLowerCase() === lowerName && !isPhoneLikeName(cName, call.number)) pushEntry(cKey, saved?.number || call.number, saved);
		});
	}
	const explicitPrimaryIdx = entries.findIndex((entry) => entry.profile?.isPrimary === true);
	if (explicitPrimaryIdx > 0) {
		const [primaryEntry] = entries.splice(explicitPrimaryIdx, 1);
		entries.unshift(primaryEntry);
	}
	return entries;
}
function summarizeLinkedPhoneCalls(linkedPhones, calls, tariffs) {
	const buckets = /* @__PURE__ */ new Map();
	linkedPhones.forEach((phone) => {
		buckets.set(phone.key, {
			totalCalls: 0,
			incoming: 0,
			outgoing: 0,
			missed: 0,
			totalDuration: 0,
			answered: 0,
			spendEtb: 0,
			lastTimestamp: 0,
			sims: /* @__PURE__ */ new Set(),
			latestRawNumber: phone.number
		});
	});
	calls.forEach((call) => {
		const key = getContactKey(call.number);
		const bucket = buckets.get(key);
		if (!bucket) return;
		bucket.totalCalls += 1;
		bucket.totalDuration += call.duration;
		if (call.direction === "incoming") {
			bucket.incoming += 1;
			if (call.duration > 0) bucket.answered += 1;
		} else if (call.direction === "outgoing") {
			bucket.outgoing += 1;
			if (call.duration > 0) bucket.answered += 1;
		} else if (call.direction === "missed") bucket.missed += 1;
		bucket.spendEtb += estimateCallCostEtb(call, tariffs);
		if (call.sim) bucket.sims.add(call.sim);
		if (call.timestamp >= bucket.lastTimestamp) {
			bucket.lastTimestamp = call.timestamp;
			if (call.number.trim()) bucket.latestRawNumber = call.number.trim();
		}
	});
	return linkedPhones.map((phone) => {
		const bucket = buckets.get(phone.key);
		const displayNum = phone.profile?.number || bucket.latestRawNumber || phone.number;
		return {
			...phone,
			number: displayNum,
			carrier: detectCarrier(displayNum),
			totalCalls: bucket.totalCalls,
			incoming: bucket.incoming,
			outgoing: bucket.outgoing,
			missed: bucket.missed,
			totalDuration: bucket.totalDuration,
			avgDuration: bucket.answered > 0 ? Math.round(bucket.totalDuration / bucket.answered) : 0,
			spendEtb: Number(bucket.spendEtb.toFixed(2)),
			lastTimestamp: bucket.lastTimestamp,
			sims: [...bucket.sims]
		};
	});
}
/**
* Merges saved contacts that share the same real (non-phone) contact name (e.g. "Abel" with 3 phones)
* into one unified directory item while keeping distinct phone-only entries separate.
*/
function groupSavedContactsByPerson(profiles, calls) {
	const callSummaryByKey = /* @__PURE__ */ new Map();
	calls.forEach((c) => {
		const k = getContactKey(c.number);
		const existing = callSummaryByKey.get(k);
		if (!existing) callSummaryByKey.set(k, {
			count: 1,
			duration: c.duration
		});
		else {
			existing.count += 1;
			existing.duration += c.duration;
		}
	});
	const groups = [];
	const byPersonName = /* @__PURE__ */ new Map();
	profiles.forEach((profile) => {
		const cleanName = profile.name?.trim() ?? "";
		const personKey = Boolean(cleanName) && !isPhoneLikeName(cleanName, profile.number) ? `name:${cleanName.toLowerCase()}` : "";
		const stat = callSummaryByKey.get(profile.key);
		const count = stat?.count ?? 0;
		const duration = stat?.duration ?? 0;
		if (personKey && byPersonName.has(personKey)) {
			const existing = byPersonName.get(personKey);
			existing.profiles.push(profile);
			existing.totalCalls += count;
			existing.totalDuration += duration;
			if ((profile.updatedAt || 0) > existing.latestUpdatedAt) existing.latestUpdatedAt = profile.updatedAt || 0;
			const currentScore = (existing.primary.isPrimary ? 100 : 0) + (existing.primary.birthday ? 4 : 0) + (existing.primary.events.length > 0 ? 2 : 0) + (existing.primary.tag ? 1 : 0);
			if ((profile.isPrimary ? 100 : 0) + (profile.birthday ? 4 : 0) + (profile.events.length > 0 ? 2 : 0) + (profile.tag ? 1 : 0) > currentScore) existing.primary = profile;
			return;
		}
		const entry = {
			id: personKey || `key:${profile.key}`,
			primary: profile,
			profiles: [profile],
			totalCalls: count,
			totalDuration: duration,
			latestUpdatedAt: profile.updatedAt || 0
		};
		groups.push(entry);
		if (personKey) byPersonName.set(personKey, entry);
	});
	groups.forEach((group) => {
		if (group.profiles.length > 1) {
			const pIdx = group.profiles.findIndex((p) => p.key === group.primary.key);
			if (pIdx > 0) {
				const [primaryProfile] = group.profiles.splice(pIdx, 1);
				group.profiles.unshift(primaryProfile);
			}
		}
	});
	return groups;
}
function startOfDayMs(d) {
	return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}
function daysUntilAnnualDate(month, day, calendar, now = /* @__PURE__ */ new Date()) {
	const todayStart = startOfDayMs(now);
	if (calendar === "ethiopian") {
		const currentEc = toEthiopianDate(now);
		for (const yearOffset of [0, 1]) {
			const targetYear = currentEc.year + yearOffset;
			const safeDay = month === 13 ? Math.min(day, targetYear % 4 === 3 ? 6 : 5) : Math.min(day, 30);
			try {
				const gcDate = toGregorianJsDate(targetYear, month, safeDay);
				const diff = Math.round((startOfDayMs(gcDate) - todayStart) / MS_PER_DAY$1);
				if (diff >= 0) return diff;
			} catch {}
		}
		return 365;
	}
	const currentYear = now.getFullYear();
	for (const yearOffset of [0, 1]) {
		const targetYear = currentYear + yearOffset;
		const maxDaysInMonth = new Date(targetYear, month, 0).getDate();
		const safeDay = Math.min(day, maxDaysInMonth);
		const candidate = new Date(targetYear, month - 1, safeDay);
		const diff = Math.round((startOfDayMs(candidate) - todayStart) / MS_PER_DAY$1);
		if (diff >= 0) return diff;
	}
	return 365;
}
function getUpcomingContactEvents(profiles, calls, withinDays = 45, now = /* @__PURE__ */ new Date()) {
	const profilesWithDates = Object.values(profiles).filter((p) => Boolean(p.birthday) || p.events.length > 0);
	if (profilesWithDates.length === 0) return [];
	const statsByKey = /* @__PURE__ */ new Map();
	calls.forEach((c) => {
		const key = getContactKey(c.number);
		const existing = statsByKey.get(key);
		if (!existing) statsByKey.set(key, {
			number: c.number,
			name: c.name?.trim() || c.number
		});
		else if (existing.name === existing.number && c.name?.trim()) existing.name = c.name.trim();
	});
	const upcoming = [];
	profilesWithDates.forEach((profile) => {
		const fallback = statsByKey.get(profile.key);
		const name = profile.name.trim() || fallback?.name || profile.number;
		const number = profile.number || fallback?.number || profile.key;
		const tag = profile.tag || "";
		if (profile.birthday) {
			const daysUntil = daysUntilAnnualDate(profile.birthday.month, profile.birthday.day, profile.birthday.calendar, now);
			if (daysUntil <= withinDays) upcoming.push({
				id: `${profile.key}-birthday`,
				contactKey: profile.key,
				number,
				name,
				tag,
				title: "Birthday",
				kind: "birthday",
				month: profile.birthday.month,
				day: profile.birthday.day,
				calendar: profile.birthday.calendar,
				daysUntil,
				isToday: daysUntil === 0
			});
		}
		profile.events.forEach((evt) => {
			const daysUntil = daysUntilAnnualDate(evt.month, evt.day, evt.calendar, now);
			if (daysUntil <= withinDays) upcoming.push({
				id: `${profile.key}-${evt.id}`,
				contactKey: profile.key,
				number,
				name,
				tag,
				title: evt.title,
				kind: "event",
				month: evt.month,
				day: evt.day,
				calendar: evt.calendar,
				daysUntil,
				isToday: daysUntil === 0
			});
		});
	});
	return upcoming.sort((a, b) => a.daysUntil - b.daysUntil || a.name.localeCompare(b.name));
}
function getFrequentAndLongCallers(calls, profiles) {
	const byKey = /* @__PURE__ */ new Map();
	contactStats(calls, profiles).forEach((stat) => {
		const key = stat.numbers && stat.numbers.length > 1 ? `person:${stat.name.trim().toLowerCase()}` : getContactKey(stat.number);
		const existing = byKey.get(key);
		const answered = stat.calls.filter((c) => c.duration > 0).length;
		if (!existing) byKey.set(key, {
			key,
			number: stat.number,
			name: stat.name,
			count: stat.count,
			duration: stat.duration,
			answered,
			lastTimestamp: stat.lastTimestamp
		});
		else {
			existing.count += stat.count;
			existing.duration += stat.duration;
			existing.answered += answered;
			if (stat.lastTimestamp > existing.lastTimestamp) existing.lastTimestamp = stat.lastTimestamp;
			if (existing.name === existing.number && stat.name !== stat.number) existing.name = stat.name;
		}
	});
	return [...byKey.values()].map((item) => {
		const profile = profiles[item.key];
		const tagFromCalls = calls.find((c) => getContactKey(c.number) === item.key && c.tag?.trim())?.tag;
		return {
			key: item.key,
			number: profile?.number || item.number,
			name: profile?.name?.trim() || item.name,
			tag: profile?.tag || tagFromCalls || "",
			count: item.count,
			duration: item.duration,
			avgDuration: item.answered > 0 ? Math.round(item.duration / item.answered) : 0,
			lastTimestamp: item.lastTimestamp
		};
	}).filter((item) => item.count >= 2 || item.duration >= 300).map((item) => {
		const isFrequent = item.count >= 3;
		const isLong = item.duration >= 450 || item.avgDuration >= 240;
		const reason = isFrequent && isLong ? "both" : isFrequent ? "frequent" : "long-time";
		return {
			...item,
			reason
		};
	}).sort((a, b) => b.count * 120 + b.duration - (a.count * 120 + a.duration));
}
function parseDateTuple(raw) {
	const clean = raw.trim();
	if (!clean) return null;
	const yearless = clean.match(/^--(\d{2})-?(\d{2})$/);
	if (yearless) {
		const month = Number(yearless[1]);
		const day = Number(yearless[2]);
		if (month >= 1 && month <= 12 && day >= 1 && day <= 31) return {
			month,
			day,
			calendar: "gregorian"
		};
	}
	const fullCompact = clean.match(/^(\d{4})-?(\d{2})-?(\d{2})/);
	if (fullCompact) {
		const year = Number(fullCompact[1]);
		const month = Number(fullCompact[2]);
		const day = Number(fullCompact[3]);
		if (month >= 1 && month <= 12 && day >= 1 && day <= 31) return {
			year,
			month,
			day,
			calendar: "gregorian"
		};
	}
	const parsed = new Date(clean);
	if (!Number.isNaN(parsed.getTime())) return {
		year: parsed.getFullYear(),
		month: parsed.getMonth() + 1,
		day: parsed.getDate(),
		calendar: "gregorian"
	};
	return null;
}
function normaliseRelationshipTag(raw) {
	const lower = raw.toLowerCase();
	if (lower.includes("family")) return "Family";
	if (lower.includes("friend")) return "Friends";
	if (lower.includes("coworker") || lower.includes("work") || lower.includes("colleague")) return "Coworkers";
	return raw.split(/[,;]/)[0]?.trim() || "";
}
async function readUploadedTextFile(file) {
	const buffer = await file.arrayBuffer();
	const bytes = new Uint8Array(buffer);
	let text;
	if (bytes.length >= 2 && bytes[0] === 255 && bytes[1] === 254) text = new TextDecoder("utf-16le").decode(bytes.subarray(2));
	else if (bytes.length >= 2 && bytes[0] === 254 && bytes[1] === 255) text = new TextDecoder("utf-16be").decode(bytes.subarray(2));
	else if (bytes.length >= 3 && bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191) text = new TextDecoder("utf-8").decode(bytes.subarray(3));
	else if (bytes.length >= 4 && bytes.length % 2 === 0) {
		const sampleLen = Math.min(bytes.length, 128);
		let evenZeros = 0;
		let oddZeros = 0;
		for (let i = 0; i < sampleLen; i += 2) {
			if (bytes[i] === 0) evenZeros += 1;
			if (bytes[i + 1] === 0) oddZeros += 1;
		}
		const pairs = sampleLen / 2;
		if (oddZeros >= pairs * .4 && evenZeros === 0) text = new TextDecoder("utf-16le").decode(bytes);
		else if (evenZeros >= pairs * .4 && oddZeros === 0) text = new TextDecoder("utf-16be").decode(bytes);
		else text = decodeUtf8OrFallback(bytes);
	} else text = decodeUtf8OrFallback(bytes);
	return text.replace(/^\uFEFF/, "");
}
function decodeUtf8OrFallback(bytes) {
	try {
		return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
	} catch {
		try {
			return new TextDecoder("windows-1252").decode(bytes);
		} catch {
			return new TextDecoder("utf-8").decode(bytes);
		}
	}
}
var qpUtf8Encoder = new TextEncoder();
function findUnquotedColon(line) {
	let inQuotes = false;
	for (let i = 0; i < line.length; i += 1) {
		const ch = line[i];
		if (ch === "\"") inQuotes = !inQuotes;
		else if (ch === ":" && !inQuotes) return i;
	}
	return -1;
}
function isQuotedPrintableLine(line) {
	const colonIdx = findUnquotedColon(line);
	if (colonIdx === -1) return false;
	const header = line.slice(0, colonIdx).toUpperCase();
	return /(?:^|;)[ \t]*(?:ENCODING=[ \t]*)?QUOTED-PRINTABLE[ \t]*(?:;|$)/.test(header);
}
function unfoldVCardLines(vcfText) {
	const rawLines = vcfText.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
	const logicalLines = [];
	let current = "";
	for (const rawLine of rawLines) {
		if (current) {
			if (isQuotedPrintableLine(current) && /=[ \t]*$/.test(current)) {
				current = current.replace(/=[ \t]*$/, "") + rawLine;
				continue;
			}
			if (rawLine.startsWith(" ") || rawLine.startsWith("	")) {
				current += rawLine.slice(1);
				continue;
			}
			logicalLines.push(current);
		}
		current = rawLine;
	}
	if (current) logicalLines.push(current);
	return logicalLines;
}
function safeTextDecode(bytes, charset) {
	const normalized = charset.trim().toLowerCase() || "utf-8";
	try {
		return new TextDecoder(normalized, { fatal: false }).decode(bytes);
	} catch {
		return new TextDecoder("utf-8", { fatal: false }).decode(bytes);
	}
}
function decodeQuotedPrintable(raw, charset) {
	const isUtf8 = !charset || charset.toLowerCase().replace(/[^a-z0-9]/g, "") === "utf8";
	const bytes = [];
	for (let i = 0; i < raw.length;) if (raw[i] === "=" && /^[0-9A-Fa-f]{2}/.test(raw.slice(i + 1, i + 3))) {
		bytes.push(Number.parseInt(raw.slice(i + 1, i + 3), 16));
		i += 3;
	} else {
		const codePoint = raw.codePointAt(i) ?? raw.charCodeAt(i);
		const ch = String.fromCodePoint(codePoint);
		if (isUtf8) {
			const encoded = qpUtf8Encoder.encode(ch);
			for (const b of encoded) bytes.push(b);
		} else bytes.push(codePoint & 255);
		i += ch.length;
	}
	return safeTextDecode(new Uint8Array(bytes), charset || "utf-8");
}
function decodeIfQuotedPrintableText(value) {
	if (!value || !value.includes("=")) return value;
	const hasConsecutiveHex = /(?:=[0-9A-Fa-f]{2}){2,}/.test(value);
	const allHex = value.match(/=[0-9A-Fa-f]{2}/g);
	if (!hasConsecutiveHex && (!allHex || allHex.length < 3)) return value;
	const cleaned = value.replace(/=[ \t]*$/, "");
	const decoded = decodeQuotedPrintable(cleaned, "utf-8");
	if (decoded && !decoded.includes("�")) return decoded;
	const trimmedIncomplete = cleaned.replace(/(?:=[89ABab][0-9A-Fa-f])+$/, "").replace(/=[C-Fc-f][0-9A-Fa-f]$/, "");
	if (trimmedIncomplete && trimmedIncomplete !== cleaned) {
		const recovered = decodeQuotedPrintable(trimmedIncomplete, "utf-8");
		if (recovered && !recovered.includes("�")) return recovered.trim();
	}
	return decoded.replace(/\uFFFD+/g, "").trim() || value;
}
function decodeBase64Text(raw, charset) {
	try {
		const cleaned = raw.replace(/\s+/g, "");
		const binary = atob(cleaned);
		const bytes = new Uint8Array(binary.length);
		for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
		return safeTextDecode(bytes, charset || "utf-8");
	} catch {
		return raw;
	}
}
function unescapeVCardValue(val, preserveNewlines = false) {
	let out = "";
	for (let i = 0; i < val.length; i += 1) {
		if (val[i] === "\\" && i + 1 < val.length) {
			const next = val[i + 1];
			if (next === "n" || next === "N") {
				out += preserveNewlines ? "\n" : " ";
				i += 1;
				continue;
			}
			if (next === "," || next === ";" || next === ":" || next === "\\") {
				out += next;
				i += 1;
				continue;
			}
		}
		out += val[i];
	}
	return out;
}
function splitUnescapedSemicolons(val) {
	const parts = [];
	let current = "";
	for (let i = 0; i < val.length; i += 1) {
		if (val[i] === "\\" && i + 1 < val.length) {
			current += val[i] + val[i + 1];
			i += 1;
			continue;
		}
		if (val[i] === ";") {
			parts.push(current);
			current = "";
		} else current += val[i];
	}
	parts.push(current);
	return parts;
}
function parseVCardContacts(vcfText) {
	const lines = unfoldVCardLines(vcfText);
	const cards = [];
	let currentCard = null;
	for (const line of lines) {
		const upper = line.trim().toUpperCase();
		if (upper === "BEGIN:VCARD") {
			currentCard = [];
			continue;
		}
		if (upper === "END:VCARD") {
			if (currentCard) cards.push(currentCard);
			currentCard = null;
			continue;
		}
		if (currentCard) currentCard.push(line);
	}
	if (currentCard && currentCard.length > 0) cards.push(currentCard);
	const profiles = [];
	cards.forEach((cardLines) => {
		let fnName = "";
		let structuredName = "";
		const phones = [];
		let birthday = null;
		const events = [];
		let tag = "";
		let notes = "";
		cardLines.forEach((line) => {
			const colonIdx = findUnquotedColon(line);
			if (colonIdx === -1) return;
			const rawHeader = line.slice(0, colonIdx);
			const rawValue = line.slice(colonIdx + 1);
			if (!rawValue.trim()) return;
			const headerParts = rawHeader.split(";");
			const propName = headerParts[0].replace(/^[^.]+\./, "").trim().toUpperCase();
			let encoding = "";
			let charset = "utf-8";
			for (const param of headerParts.slice(1)) {
				const cleanParam = param.trim();
				const eqIdx = cleanParam.indexOf("=");
				if (eqIdx === -1) {
					const bare = cleanParam.toUpperCase();
					if (bare === "QUOTED-PRINTABLE") encoding = "QP";
					else if (bare === "B" || bare === "BASE64") encoding = "BASE64";
				} else {
					const pKey = cleanParam.slice(0, eqIdx).trim().toUpperCase();
					const pVal = cleanParam.slice(eqIdx + 1).trim().replace(/^"(.*)"$/, "$1");
					if (pKey === "ENCODING") {
						const upVal = pVal.toUpperCase();
						if (upVal === "QUOTED-PRINTABLE") encoding = "QP";
						else if (upVal === "B" || upVal === "BASE64") encoding = "BASE64";
					} else if (pKey === "CHARSET") charset = pVal;
				}
			}
			const decodeSegment = (seg) => {
				if (encoding === "QP") return decodeQuotedPrintable(seg, charset);
				if (encoding === "BASE64") return decodeBase64Text(seg, charset);
				return decodeIfQuotedPrintableText(seg);
			};
			if (propName === "FN") {
				const decoded = unescapeVCardValue(decodeSegment(rawValue)).trim();
				if (decoded) fnName = decoded;
			} else if (propName === "N" && !structuredName) {
				const decodedParts = splitUnescapedSemicolons(rawValue).map((part) => unescapeVCardValue(decodeSegment(part)).trim());
				const formatted = [
					decodedParts[3],
					decodedParts[1],
					decodedParts[2],
					decodedParts[0],
					decodedParts[4]
				].filter(Boolean).join(" ").trim();
				if (formatted) structuredName = formatted;
			} else if (propName === "TEL") {
				const cleanedTel = decodeSegment(rawValue).trim().replace(/^tel:/i, "").trim();
				if (cleanedTel) phones.push(cleanedTel);
			} else if (propName === "BDAY") birthday = parseDateTuple(decodeSegment(rawValue).trim());
			else if (propName === "ANNIVERSARY" || propName === "X-ANNIVERSARY") {
				const parsed = parseDateTuple(decodeSegment(rawValue).trim());
				if (parsed) events.push({
					id: `evt-${events.length + 1}`,
					title: "Anniversary",
					month: parsed.month,
					day: parsed.day,
					year: parsed.year,
					calendar: "gregorian"
				});
			} else if (propName === "CATEGORIES") tag = normaliseRelationshipTag(unescapeVCardValue(decodeSegment(rawValue)));
			else if (propName === "NOTE") notes = unescapeVCardValue(decodeSegment(rawValue), true).trim();
		});
		const uniquePhones = [];
		const seenKeys = /* @__PURE__ */ new Set();
		phones.forEach((rawPhone) => {
			const key = getContactKey(rawPhone);
			if (!key || seenKeys.has(key)) return;
			seenKeys.add(key);
			uniquePhones.push(rawPhone);
		});
		if (uniquePhones.length === 0) return;
		const now = Date.now();
		uniquePhones.forEach((phone, idx) => {
			const key = getContactKey(phone);
			const resolvedName = fnName || structuredName || phone;
			profiles.push({
				key,
				number: phone,
				name: resolvedName,
				tag,
				birthday,
				events: events.map((ev, eIdx) => ({
					...ev,
					id: `${ev.id}-${idx}-${eIdx}`
				})),
				notes,
				updatedAt: now
			});
		});
	});
	return profiles;
}
function parseCsvRows(source) {
	const rows = [];
	let row = [];
	let cell = "";
	let inQuotes = false;
	for (let i = 0; i < source.length; i += 1) {
		const ch = source[i];
		if (inQuotes) {
			if (ch === "\"") {
				if (source[i + 1] === "\"") {
					cell += "\"";
					i += 1;
				} else inQuotes = false;
			} else cell += ch;
			continue;
		}
		if (ch === "\"") inQuotes = true;
		else if (ch === ",") {
			row.push(cell.trim());
			cell = "";
		} else if (ch === "\n" || ch === "\r") {
			if (ch === "\r" && source[i + 1] === "\n") i += 1;
			row.push(cell.trim());
			if (row.some((v) => v !== "")) rows.push(row);
			row = [];
			cell = "";
		} else cell += ch;
	}
	row.push(cell.trim());
	if (row.some((v) => v !== "")) rows.push(row);
	return rows;
}
function isPhoneCsvHeader(normalizedHeader) {
	if (!normalizedHeader) return false;
	if (normalizedHeader.includes("phonetic") || normalizedHeader.includes("type") || normalizedHeader.includes("label") || normalizedHeader.includes("country")) return false;
	return normalizedHeader === "phone" || normalizedHeader === "mobile" || normalizedHeader === "number" || normalizedHeader === "phonenumber" || normalizedHeader === "cell" || normalizedHeader === "tel" || normalizedHeader === "telephone" || /^phone\d*value$/.test(normalizedHeader) || /^phone\d+$/.test(normalizedHeader) || /^mobile\d+$/.test(normalizedHeader) || /^(secondary|other|work|home|alt|alternate)phone\d*$/.test(normalizedHeader);
}
function parseCsvContacts(csvText) {
	const rows = parseCsvRows(csvText.replace(/^\uFEFF/, ""));
	if (rows.length < 2) return [];
	const headers = rows[0].map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ""));
	const findCol = (aliases) => headers.findIndex((h) => aliases.some((alias) => h === alias || h.includes(alias)));
	const nameIdx = findCol([
		"name",
		"fullname",
		"displayname"
	]);
	const firstIdx = findCol(["givenname", "firstname"]);
	const lastIdx = findCol(["familyname", "lastname"]);
	const phoneColIndices = headers.map((h, idx) => isPhoneCsvHeader(h) ? idx : -1).filter((idx) => idx >= 0);
	if (phoneColIndices.length === 0) {
		const fallbackIdx = findCol([
			"phone1value",
			"phone",
			"mobile",
			"number",
			"phonenumber"
		]);
		if (fallbackIdx >= 0) phoneColIndices.push(fallbackIdx);
	}
	const bdayIdx = findCol([
		"birthday",
		"bday",
		"dob"
	]);
	const tagIdx = findCol([
		"groupmembership",
		"tag",
		"category",
		"relationship"
	]);
	const noteIdx = findCol(["notes", "note"]);
	if (phoneColIndices.length === 0) return [];
	const profiles = [];
	const now = Date.now();
	rows.slice(1).forEach((row) => {
		const rawName = decodeIfQuotedPrintableText((nameIdx >= 0 ? row[nameIdx] : "") || [firstIdx >= 0 ? row[firstIdx] : "", lastIdx >= 0 ? row[lastIdx] : ""].filter(Boolean).join(" "));
		const birthday = bdayIdx >= 0 ? parseDateTuple(row[bdayIdx] ?? "") : null;
		const tag = tagIdx >= 0 ? normaliseRelationshipTag(decodeIfQuotedPrintableText(row[tagIdx] ?? "")) : "";
		const notes = noteIdx >= 0 ? decodeIfQuotedPrintableText(row[noteIdx] ?? "") : "";
		const seenKeys = /* @__PURE__ */ new Set();
		phoneColIndices.forEach((colIdx) => {
			const cellValue = row[colIdx]?.trim();
			if (!cellValue) return;
			cellValue.split(/\s*:::\s*/).map((s) => s.trim()).filter(Boolean).forEach((phone) => {
				const key = getContactKey(phone);
				if (!key || seenKeys.has(key)) return;
				seenKeys.add(key);
				profiles.push({
					key,
					number: phone,
					name: rawName.trim() || phone,
					tag,
					birthday,
					events: [],
					notes,
					updatedAt: now
				});
			});
		});
	});
	return profiles;
}
function isContactPickerSupported() {
	if (hasNativePhoneContactsPlugin()) return true;
	if (isNativeCapacitor()) return false;
	if (typeof navigator === "undefined") return false;
	const nav = navigator;
	return Boolean(nav.contacts && typeof nav.contacts.select === "function");
}
async function pickPhoneContacts() {
	if (hasNativePhoneContactsPlugin()) try {
		const res = await pickNativePhoneContacts();
		if (res.cancelled || res.contacts.length === 0) return {
			supported: true,
			contacts: []
		};
		return {
			supported: true,
			contacts: res.contacts.map((entry) => ({
				key: getContactKey(entry.number),
				number: entry.number,
				name: entry.name || entry.number,
				tag: "",
				birthday: null,
				events: [],
				notes: "Imported from phone contacts",
				updatedAt: Date.now()
			}))
		};
	} catch (err) {
		return {
			supported: true,
			contacts: [],
			error: err instanceof Error ? err.message : "Could not open the phone contacts picker."
		};
	}
	if (!isContactPickerSupported()) return {
		supported: false,
		contacts: [],
		error: isNativeCapacitor() ? "Native phone contact picker requires the latest app build. Use Import .vcf / CSV in the meantime." : "Direct phone contact picker is supported on Android Chrome or the Android app. Use .vcf or CSV import on this browser."
	};
	const nav = navigator;
	try {
		const entries = await nav.contacts.select(["name", "tel"], { multiple: true });
		const profiles = [];
		const now = Date.now();
		entries.forEach((entry) => {
			const tels = (entry.tel ?? []).map((t) => t?.trim()).filter(Boolean);
			if (tels.length === 0) return;
			const seenKeys = /* @__PURE__ */ new Set();
			const baseName = entry.name?.[0]?.trim() || "";
			tels.forEach((tel) => {
				const key = getContactKey(tel);
				if (!key || seenKeys.has(key)) return;
				seenKeys.add(key);
				profiles.push({
					key,
					number: tel,
					name: baseName || tel,
					tag: "",
					birthday: null,
					events: [],
					notes: "Imported from phone contacts",
					updatedAt: now
				});
			});
		});
		return {
			supported: true,
			contacts: profiles
		};
	} catch (err) {
		return {
			supported: true,
			contacts: [],
			error: err instanceof Error ? err.message : "Contact picker was cancelled."
		};
	}
}
function canSyncAllPhoneContacts() {
	return hasNativeBulkContactsSync();
}
function cleanContactNote(note) {
	const trimmed = (note ?? "").trim();
	if (!trimmed || trimmed.toLowerCase() === "loaded from phone contacts") return "";
	return trimmed;
}
function mapNativeContactsToProfiles(rawContacts) {
	const now = Date.now();
	return rawContacts.map((entry) => {
		const parsedBday = entry.birthday ? parseDateTuple(entry.birthday) : null;
		return {
			key: getContactKey(entry.number),
			number: entry.number,
			name: entry.name || entry.number,
			tag: "",
			birthday: parsedBday,
			events: [],
			notes: "",
			updatedAt: now
		};
	});
}
async function loadAllPhoneContacts() {
	if (!hasNativeBulkContactsSync()) return {
		supported: false,
		granted: false,
		contacts: [],
		error: isNativeCapacitor() ? "Bulk phone contact loading requires the latest Android APK build. Use Pick phone contacts or Import .vcf / CSV." : "Bulk phone contact loading is available in the Android app. On web, use Import .vcf / CSV."
	};
	try {
		const res = await syncAllNativePhoneContacts();
		if (!res.granted) return {
			supported: true,
			granted: false,
			contacts: [],
			error: "Contacts permission was denied. Allow Contacts permission in Android settings to load saved contacts."
		};
		return {
			supported: true,
			granted: true,
			contacts: mapNativeContactsToProfiles(res.contacts)
		};
	} catch (err) {
		return {
			supported: true,
			granted: false,
			contacts: [],
			error: err instanceof Error ? err.message : "Could not load saved contacts from your phone."
		};
	}
}
async function loadAllPhoneContactsIfGranted() {
	if (!hasNativeBulkContactsSync()) return {
		granted: false,
		contacts: []
	};
	try {
		const res = await syncAllNativePhoneContactsIfGranted();
		if (!res.granted) return {
			granted: false,
			contacts: []
		};
		return {
			granted: true,
			contacts: mapNativeContactsToProfiles(res.contacts)
		};
	} catch {
		return {
			granted: false,
			contacts: []
		};
	}
}
var LEGACY_SAMPLE_PROFILES = {
	"911248890": "dawit bekele",
	"941505775": "melek",
	"912904411": "hanna girma",
	"945001872": "abel tesfaye",
	"933801122": "yonas alemu",
	"922310442": "sara tadesse"
};
var LEGACY_ABELA_TEST_KEYS = new Set(Array.from({ length: 20 }, (_, i) => `9117788${80 + i}`));
var LEGACY_SAMPLE_FAVORITE_KEYS = /* @__PURE__ */ new Set(["911248890", "922310442"]);
/** Identifies legacy sample contact profiles previously seeded by demo/test helpers. */
function isLegacySampleContactProfile(profile) {
	const key = getContactKey(profile.key || profile.number);
	const name = (profile.name || "").trim().toLowerCase();
	if (!key) return false;
	const expected = LEGACY_SAMPLE_PROFILES[key];
	if (expected && name === expected) return true;
	if (LEGACY_ABELA_TEST_KEYS.has(key) && name === "abela") return true;
	return false;
}
/** Identifies legacy sample calls previously seeded into signed-in accounts. */
function isLegacySampleCall(call) {
	const key = getContactKey(call.number);
	if (!key) return false;
	const name = (call.name || "").trim().toLowerCase();
	const note = (call.note || "").trim().toLowerCase();
	const expected = LEGACY_SAMPLE_PROFILES[key];
	if (expected && name === expected) return true;
	if (key === "918440219" && !name && note === "courier delivery call") return true;
	if (LEGACY_ABELA_TEST_KEYS.has(key) && name === "abela") return true;
	return false;
}
/** Identifies legacy sample scheduled calls previously seeded into signed-in accounts. */
function isLegacySampleScheduledCall(sched) {
	return sched.id === "sched-sample-1" || sched.id === "sched-sample-2";
}
/**
* Surfaces phone numbers that appear at least `minCalls` times in call history
* without an existing profile in the saved contacts directory.
*/
function findUnsavedFrequentCallers(calls, contacts, options = {}) {
	const minCalls = Math.max(2, Math.round(options.minCalls ?? 3));
	const maxResults = Math.max(1, Math.round(options.maxResults ?? 30));
	const savedKeys = /* @__PURE__ */ new Set();
	Object.values(contacts).forEach((profile) => {
		if (profile.key) savedKeys.add(profile.key);
		const normalized = getContactKey(profile.number);
		if (normalized) savedKeys.add(normalized);
	});
	const buckets = /* @__PURE__ */ new Map();
	calls.forEach((call) => {
		if (isHiddenCallerNumber(call.number)) return;
		const key = getContactKey(call.number);
		if (!key || savedKeys.has(key)) return;
		let bucket = buckets.get(key);
		if (!bucket) {
			bucket = {
				number: call.number.trim() || key,
				callerNameHint: "",
				totalCalls: 0,
				incoming: 0,
				outgoing: 0,
				missed: 0,
				totalDuration: 0,
				lastTimestamp: 0
			};
			buckets.set(key, bucket);
		}
		bucket.totalCalls += 1;
		bucket.totalDuration += call.duration;
		if (call.direction === "incoming") bucket.incoming += 1;
		else if (call.direction === "outgoing") bucket.outgoing += 1;
		else if (call.direction === "missed") bucket.missed += 1;
		if (call.timestamp >= bucket.lastTimestamp) {
			bucket.lastTimestamp = call.timestamp;
			if (call.number.trim()) bucket.number = call.number.trim();
		}
		const cleanName = call.name?.trim() ?? "";
		if (cleanName && !isPhoneLikeName(cleanName, call.number) && !bucket.callerNameHint) bucket.callerNameHint = cleanName;
	});
	const results = [];
	buckets.forEach((bucket, key) => {
		if (bucket.totalCalls < minCalls) return;
		results.push({
			key,
			number: bucket.number,
			callerNameHint: bucket.callerNameHint,
			carrier: detectCarrier(bucket.number),
			totalCalls: bucket.totalCalls,
			incoming: bucket.incoming,
			outgoing: bucket.outgoing,
			missed: bucket.missed,
			totalDuration: bucket.totalDuration,
			lastTimestamp: bucket.lastTimestamp
		});
	});
	return results.sort((a, b) => b.totalCalls - a.totalCalls || b.lastTimestamp - a.lastTimestamp).slice(0, maxResults);
}
var DUPLICATE_SUFFIX_RE = /(?:[\s\-_/·()]+(?:sfc|etc|safaricom|ethio(?:\s*telecom)?|ethiotel|telecom|sim\s*[12]|work|office|home|mobile|cell|personal|business|new|old|alt|2nd|second|line\s*[12]|#\s*[12]|[12]))+\s*$/i;
function normaliseDuplicateBaseName(raw) {
	let cleaned = raw.trim().replace(/^(?:dr|mr|mrs|ms|eng|ato|w\/ro|w\/t)\.?\s+/i, "").replace(/[()[\]]/g, " ").replace(/\s+/g, " ").trim();
	for (let i = 0; i < 3; i += 1) {
		const next = cleaned.replace(DUPLICATE_SUFFIX_RE, "").trim();
		if (!next || next === cleaned) break;
		cleaned = next;
	}
	return cleaned.toLowerCase().replace(/[^a-z0-9\u1200-\u137f\s]/g, " ").replace(/\s+/g, " ").trim();
}
/**
* Detects saved contacts that likely belong to the same person under slightly
* different names (e.g. "Abebe" + "Abebe SFC", "Selam Work" + "Selam 2").
* Exact identical names are already grouped by `groupSavedContactsByPerson`.
*/
function findDuplicateContactCandidates(profiles) {
	const byBase = /* @__PURE__ */ new Map();
	profiles.forEach((profile) => {
		const rawName = profile.name?.trim() ?? "";
		if (!rawName || isPhoneLikeName(rawName, profile.number)) return;
		const base = normaliseDuplicateBaseName(rawName);
		if (base.length < 3) return;
		const list = byBase.get(base) ?? [];
		list.push(profile);
		byBase.set(base, list);
	});
	const candidates = [];
	byBase.forEach((group, baseKey) => {
		if (group.length < 2) return;
		const distinctKeys = new Set(group.map((p) => p.key));
		const distinctNames = new Set(group.map((p) => p.name.trim().toLowerCase()));
		if (distinctKeys.size < 2 || distinctNames.size < 2) return;
		const bestRaw = [...group].sort((a, b) => {
			const aHasSuffix = DUPLICATE_SUFFIX_RE.test(a.name.trim()) ? 1 : 0;
			const bHasSuffix = DUPLICATE_SUFFIX_RE.test(b.name.trim()) ? 1 : 0;
			if (aHasSuffix !== bHasSuffix) return aHasSuffix - bHasSuffix;
			return a.name.trim().length - b.name.trim().length;
		})[0].name.trim();
		const suggestedName = bestRaw.replace(DUPLICATE_SUFFIX_RE, "").trim() || bestRaw;
		const reason = group.some((p) => DUPLICATE_SUFFIX_RE.test(p.name.trim())) ? "Matching name with carrier or slot suffix" : "Matching contact name variation";
		const orderedProfiles = [...group].sort((a, b) => {
			if (a.isPrimary && !b.isPrimary) return -1;
			if (!a.isPrimary && b.isPrimary) return 1;
			return a.name.length - b.name.length;
		});
		candidates.push({
			id: `dup:${baseKey}:${orderedProfiles.map((p) => p.key).sort().join(",")}`,
			suggestedName,
			profiles: orderedProfiles,
			reason
		});
	});
	return candidates.sort((a, b) => b.profiles.length - a.profiles.length || a.suggestedName.localeCompare(b.suggestedName));
}
var TIME_WINDOWS = {
	morning: {
		label: "Morning",
		hours: "6 AM–12 PM"
	},
	afternoon: {
		label: "Afternoon",
		hours: "12–5 PM"
	},
	evening: {
		label: "Evening",
		hours: "5–9 PM"
	},
	night: {
		label: "Night",
		hours: "9 PM–6 AM"
	}
};
function getTimeOfDayBucket(timestamp) {
	const hr = new Date(timestamp).getHours();
	if (hr >= 6 && hr < 12) return "morning";
	if (hr >= 12 && hr < 17) return "afternoon";
	if (hr >= 17 && hr < 21) return "evening";
	return "night";
}
/**
* Computes the best time of day to reach a contact based on historical answered vs missed calls,
* plus the most responsive carrier line when the contact has 2+ numbers.
*/
function computeBestCallTimeInsight(calls, linkedPhones = []) {
	if (calls.length < 3) return null;
	const buckets = {
		morning: {
			answered: 0,
			total: 0
		},
		afternoon: {
			answered: 0,
			total: 0
		},
		evening: {
			answered: 0,
			total: 0
		},
		night: {
			answered: 0,
			total: 0
		}
	};
	let totalAnswered = 0;
	let totalAttempts = 0;
	const answeredByKey = /* @__PURE__ */ new Map();
	calls.forEach((call) => {
		const isAnswered = (call.direction === "incoming" || call.direction === "outgoing") && call.duration > 0;
		if (!(isAnswered || call.direction === "missed" || call.direction === "rejected" || call.direction === "outgoing")) return;
		const bucket = getTimeOfDayBucket(call.timestamp);
		buckets[bucket].total += 1;
		totalAttempts += 1;
		if (isAnswered) {
			buckets[bucket].answered += 1;
			totalAnswered += 1;
			const k = getContactKey(call.number);
			if (k) answeredByKey.set(k, (answeredByKey.get(k) ?? 0) + 1);
		}
	});
	if (totalAttempts < 3 || totalAnswered === 0) return null;
	let bestWindow = "afternoon";
	let bestScore = -1;
	Object.keys(buckets).forEach((win) => {
		const b = buckets[win];
		if (b.answered === 0) return;
		const score = (b.answered + .5) / (b.total + 1) + Math.log2(b.answered + 1) * .18;
		if (score > bestScore) {
			bestScore = score;
			bestWindow = win;
		}
	});
	const bestBucket = buckets[bestWindow];
	const windowAnswerRate = bestBucket.total > 0 ? Math.round(bestBucket.answered / bestBucket.total * 100) : 0;
	const overallAnswerRate = Math.round(totalAnswered / totalAttempts * 100);
	let bestCarrierHint = null;
	if (linkedPhones.length > 1) {
		const ranked = linkedPhones.map((p) => ({
			phone: p,
			answered: answeredByKey.get(p.key) ?? 0
		})).sort((a, b) => b.answered - a.answered);
		if (ranked[0] && ranked[0].answered >= 2 && ranked[0].answered > (ranked[1]?.answered ?? 0)) bestCarrierHint = ranked[0].phone.carrier === "ETC" || ranked[0].phone.carrier === "SFC" ? `Best on ${ranked[0].phone.carrier}` : null;
	}
	const meta = TIME_WINDOWS[bestWindow];
	const parts = [
		`${meta.label} (${meta.hours})`,
		`${windowAnswerRate}% answered`,
		bestCarrierHint
	].filter(Boolean);
	return {
		bestWindow,
		windowLabel: meta.label,
		windowHours: meta.hours,
		windowAnswerRate,
		overallAnswerRate,
		answeredCount: totalAnswered,
		totalCalls: totalAttempts,
		bestCarrierHint,
		summaryText: parts.join(" · ")
	};
}
// src/lib/gamificationConstants.ts
var EAT_UTC_OFFSET_MS = 108e5;
var POINTS_CONFIG = {
	DAILY_FIRST_OPEN: 5,
	QUICK_MISSED_CALLBACK: 10,
	CALL_TAG_OR_NOTE: 3,
	STREAK_MILESTONE_BONUS: 20,
	WISH_OPENED: 5,
	RECONNECT_CONTACT: 10
};
var STREAK_BONUS_DAYS = [
	7,
	30,
	100
];
var BADGE_DEFINITIONS = [
	{
		id: "first_open",
		title: "First Open",
		description: "Opened Call Analyzer - ETH and started tracking locally.",
		requirementLabel: "1 active day (EAT)",
		icon: "sparkles"
	},
	{
		id: "streak_7",
		title: "7-Day Streak",
		description: "Used the app 7 consecutive calendar days in East Africa Time.",
		requirementLabel: "7-day daily streak",
		icon: "flame"
	},
	{
		id: "streak_30",
		title: "30-Day Streak",
		description: "Maintained a 30-day usage streak and earned +20 bonus points.",
		requirementLabel: "30-day daily streak",
		icon: "trophy"
	},
	{
		id: "streak_100",
		title: "100-Day Streak",
		description: "Reached 100 consecutive days of daily usage in EAT (UTC+3).",
		requirementLabel: "100-day daily streak",
		icon: "crown"
	},
	{
		id: "quick_returner",
		title: "Quick Returner",
		description: "Returned 5 missed calls within your chosen reminder window.",
		requirementLabel: `5 quick callbacks`,
		icon: "phone"
	},
	{
		id: "organized_caller",
		title: "Organized Caller",
		description: "Added notes or tags to 5 calls for clean follow-up tracking.",
		requirementLabel: `5 tagged/noted calls`,
		icon: "tag"
	}
];
var CONTACT_MILESTONE_DAYS = [
	3,
	7,
	14,
	30,
	60,
	100,
	200,
	365
];
var CONTACT_POINTS_CONFIG = {
	CONNECTED_DAY: 2,
	QUICK_CALLBACK: 10,
	CALL_TAG_OR_NOTE: 3,
	MILESTONE_BONUS: {
		3: 15,
		7: 30,
		14: 50,
		30: 100,
		60: 175,
		100: 300,
		200: 500,
		365: 1e3
	}
};
var CONTACT_BADGE_DEFINITIONS = [
	{
		id: "contact_3d",
		days: 3,
		title: "3 Days Connected",
		description: "You made 3 consecutive days of connected calls.",
		points: CONTACT_POINTS_CONFIG.MILESTONE_BONUS[3]
	},
	{
		id: "contact_7d",
		days: 7,
		title: "7-Day Bond",
		description: "Connected 7 consecutive EAT days with this contact.",
		points: CONTACT_POINTS_CONFIG.MILESTONE_BONUS[7]
	},
	{
		id: "contact_14d",
		days: 14,
		title: "14-Day Rhythm",
		description: "Two full weeks of consecutive daily calls.",
		points: CONTACT_POINTS_CONFIG.MILESTONE_BONUS[14]
	},
	{
		id: "contact_30d",
		days: 30,
		title: "30-Day Circle",
		description: "Connected 30 straight calendar days.",
		points: CONTACT_POINTS_CONFIG.MILESTONE_BONUS[30]
	},
	{
		id: "contact_60d",
		days: 60,
		title: "60-Day Trust",
		description: "Maintained a 60-day consecutive call streak.",
		points: CONTACT_POINTS_CONFIG.MILESTONE_BONUS[60]
	},
	{
		id: "contact_100d",
		days: 100,
		title: "100-Day Milestone",
		description: "Reached 100 consecutive days in touch.",
		points: CONTACT_POINTS_CONFIG.MILESTONE_BONUS[100]
	},
	{
		id: "contact_200d",
		days: 200,
		title: "200-Day Pillar",
		description: "200 consecutive days of staying connected.",
		points: CONTACT_POINTS_CONFIG.MILESTONE_BONUS[200]
	},
	{
		id: "contact_365d",
		days: 365,
		title: "365-Day Year",
		description: "A full year of consecutive daily calls.",
		points: CONTACT_POINTS_CONFIG.MILESTONE_BONUS[365]
	}
];
// src/lib/gamification.ts
var DAY_MS = 864e5;
function toEatDateString(timestampMs = Date.now()) {
	const shifted = new Date(timestampMs + EAT_UTC_OFFSET_MS);
	return `${shifted.getUTCFullYear()}-${String(shifted.getUTCMonth() + 1).padStart(2, "0")}-${String(shifted.getUTCDate()).padStart(2, "0")}`;
}
function parseEatDateToUtcMidnight(eatDate) {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(eatDate.trim());
	if (!match) return null;
	const year = Number(match[1]);
	const month = Number(match[2]);
	const day = Number(match[3]);
	if (month < 1 || month > 12 || day < 1 || day > 31) return null;
	return Date.UTC(year, month - 1, day);
}
function eatDateDiffDays(fromEatDate, toEatDate) {
	const fromMs = parseEatDateToUtcMidnight(fromEatDate);
	const toMs = parseEatDateToUtcMidnight(toEatDate);
	if (fromMs === null || toMs === null) return NaN;
	return Math.round((toMs - fromMs) / DAY_MS);
}
function getEffectiveStreak(streaks, nowMs = Date.now()) {
	if (!streaks.lastActiveDate) return {
		currentStreak: 0,
		longestStreak: Math.max(0, streaks.longestStreak),
		lastActiveDate: null,
		totalActiveDays: Math.max(0, streaks.totalActiveDays ?? 0)
	};
	const todayEat = toEatDateString(nowMs);
	const diff = eatDateDiffDays(streaks.lastActiveDate, todayEat);
	if (!Number.isFinite(diff) || diff > 1) return {
		currentStreak: 0,
		longestStreak: Math.max(0, streaks.longestStreak),
		lastActiveDate: streaks.lastActiveDate,
		totalActiveDays: Math.max(0, streaks.totalActiveDays ?? 0)
	};
	return {
		currentStreak: Math.max(0, streaks.currentStreak),
		longestStreak: Math.max(streaks.currentStreak, streaks.longestStreak),
		lastActiveDate: streaks.lastActiveDate,
		totalActiveDays: Math.max(0, streaks.totalActiveDays ?? 0)
	};
}
function computeScoreFromHistory(history) {
	return history.reduce((sum, entry) => sum + (Number.isFinite(entry.points) ? entry.points : 0), 0);
}
function mergePointsHistory(existing, incoming) {
	if (incoming.length === 0) return {
		merged: existing,
		added: []
	};
	const byId = /* @__PURE__ */ new Map();
	existing.forEach((entry) => {
		if (entry && entry.id) byId.set(entry.id, entry);
	});
	const added = [];
	incoming.forEach((entry) => {
		if (!entry || !entry.id) return;
		if (!byId.has(entry.id)) {
			byId.set(entry.id, entry);
			added.push(entry);
		}
	});
	if (added.length === 0) return {
		merged: existing,
		added: []
	};
	return {
		merged: Array.from(byId.values()).sort((a, b) => b.timestamp - a.timestamp),
		added
	};
}
function applyDailyAppOpen(currentStreaks, existingHistory, nowMs = Date.now()) {
	const todayEat = toEatDateString(nowMs);
	const existingIds = new Set(existingHistory.map((item) => item.id));
	const dailyEntryId = `daily_open:${todayEat}`;
	const lastDate = currentStreaks.lastActiveDate;
	const diff = lastDate ? eatDateDiffDays(lastDate, todayEat) : NaN;
	if (lastDate && Number.isFinite(diff) && diff < 0) return {
		streaks: currentStreaks,
		history: existingHistory,
		addedPoints: [],
		changed: false
	};
	let nextStreaks = currentStreaks;
	let streakChanged = false;
	const newEntries = [];
	if (lastDate !== todayEat) {
		const nextCurrent = lastDate && diff === 1 ? Math.max(0, currentStreaks.currentStreak) + 1 : 1;
		nextStreaks = {
			currentStreak: nextCurrent,
			longestStreak: Math.max(currentStreaks.longestStreak, nextCurrent),
			lastActiveDate: todayEat,
			totalActiveDays: Math.max(0, currentStreaks.totalActiveDays ?? 0) + 1
		};
		streakChanged = true;
	}
	if (!existingIds.has(dailyEntryId)) newEntries.push({
		id: dailyEntryId,
		reason: "daily_open",
		points: POINTS_CONFIG.DAILY_FIRST_OPEN,
		label: `Daily open (${todayEat} EAT)`,
		timestamp: nowMs,
		eatDate: todayEat
	});
	for (const milestone of STREAK_BONUS_DAYS) if (nextStreaks.currentStreak >= milestone) {
		const bonusId = `streak_bonus:${milestone}`;
		if (!existingIds.has(bonusId)) newEntries.push({
			id: bonusId,
			reason: "streak_bonus",
			points: POINTS_CONFIG.STREAK_MILESTONE_BONUS,
			label: `${milestone}-day usage streak bonus`,
			timestamp: nowMs,
			eatDate: todayEat,
			meta: String(milestone)
		});
	}
	if (!streakChanged && newEntries.length === 0) return {
		streaks: currentStreaks,
		history: existingHistory,
		addedPoints: [],
		changed: false
	};
	const { merged, added } = mergePointsHistory(existingHistory, newEntries);
	return {
		streaks: nextStreaks,
		history: merged,
		addedPoints: added,
		changed: streakChanged || added.length > 0
	};
}
function detectQuickMissedCallbacks(calls, existingHistory, windowMinutes, nowMs = Date.now()) {
	if (calls.length < 2) return {
		history: existingHistory,
		addedPoints: []
	};
	const windowMs = Math.max(1, windowMinutes) * 6e4;
	const existingIds = new Set(existingHistory.map((item) => item.id));
	const byNumber = /* @__PURE__ */ new Map();
	calls.forEach((call) => {
		if (isHiddenCallerNumber(call.number)) return;
		const norm = normaliseEthPhone(call.number);
		if (!norm) return;
		let bucket = byNumber.get(norm);
		if (!bucket) {
			bucket = {
				missed: [],
				outgoing: []
			};
			byNumber.set(norm, bucket);
		}
		if (call.direction === "missed") bucket.missed.push(call);
		else if (call.direction === "outgoing") bucket.outgoing.push(call);
	});
	const newEntries = [];
	byNumber.forEach((bucket) => {
		if (bucket.missed.length === 0 || bucket.outgoing.length === 0) return;
		const missedSorted = [...bucket.missed].sort((a, b) => a.timestamp - b.timestamp);
		const outgoingSorted = [...bucket.outgoing].sort((a, b) => a.timestamp - b.timestamp);
		const matchedMissed = /* @__PURE__ */ new Set();
		outgoingSorted.forEach((out) => {
			let candidate = null;
			for (let i = missedSorted.length - 1; i >= 0; i -= 1) {
				const m = missedSorted[i];
				if (matchedMissed.has(m.id)) continue;
				if (m.timestamp < out.timestamp && out.timestamp - m.timestamp <= windowMs) {
					candidate = m;
					break;
				}
			}
			if (!candidate) return;
			matchedMissed.add(candidate.id);
			const entryId = `quick_callback:${candidate.id}`;
			if (existingIds.has(entryId)) return;
			existingIds.add(entryId);
			const targetName = candidate.name?.trim() || candidate.number;
			newEntries.push({
				id: entryId,
				reason: "quick_callback",
				points: POINTS_CONFIG.QUICK_MISSED_CALLBACK,
				label: `Quick callback (${targetName})`,
				timestamp: out.timestamp || nowMs,
				eatDate: toEatDateString(out.timestamp || nowMs),
				meta: candidate.id
			});
		});
	});
	if (newEntries.length === 0) return {
		history: existingHistory,
		addedPoints: []
	};
	const { merged, added } = mergePointsHistory(existingHistory, newEntries);
	return {
		history: merged,
		addedPoints: added
	};
}
function createTagOrNotePointEntry(call, existingHistory, nowMs = Date.now()) {
	if (call.direction === "rejected" || call.direction === "blocked" || call.direction === "voicemail") return null;
	if (!Boolean(call.tag?.trim() || call.note?.trim())) return null;
	const entryId = `call_tag_or_note:${call.id}`;
	if (existingHistory.some((item) => item.id === entryId)) return null;
	const targetName = call.name?.trim() || call.number;
	return {
		id: entryId,
		reason: "call_tag_or_note",
		points: POINTS_CONFIG.CALL_TAG_OR_NOTE,
		label: `Added tag or note (${targetName})`,
		timestamp: nowMs,
		eatDate: toEatDateString(nowMs),
		meta: call.id
	};
}
function reconcileBadges(streaks, history, existingBadges, nowMs = Date.now()) {
	const byId = /* @__PURE__ */ new Map();
	existingBadges.forEach((b) => {
		if (b && b.id) byId.set(b.id, b);
	});
	const quickCallbacksCount = history.filter((e) => e.reason === "quick_callback").length;
	const taggedOrNotedCount = history.filter((e) => e.reason === "call_tag_or_note").length;
	const unlockedCheck = {
		first_open: (streaks.totalActiveDays ?? 0) >= 1 || streaks.lastActiveDate !== null || history.some((e) => e.reason === "daily_open"),
		streak_7: streaks.longestStreak >= 7,
		streak_30: streaks.longestStreak >= 30,
		streak_100: streaks.longestStreak >= 100,
		quick_returner: quickCallbacksCount >= 5,
		organized_caller: taggedOrNotedCount >= 5
	};
	const newlyUnlocked = [];
	BADGE_DEFINITIONS.forEach((def) => {
		const existing = byId.get(def.id);
		if (existing) {
			byId.set(def.id, {
				...existing,
				title: def.title,
				description: def.description
			});
			return;
		}
		if (unlockedCheck[def.id]) {
			const badge = {
				id: def.id,
				title: def.title,
				description: def.description,
				unlockedAt: nowMs
			};
			byId.set(def.id, badge);
			newlyUnlocked.push(badge);
		}
	});
	return {
		badges: Array.from(byId.values()).sort((a, b) => a.unlockedAt - b.unlockedAt),
		newlyUnlocked
	};
}
function buildEmptyContactStatus(contactKey, number, displayName, tag = "") {
	const badges = CONTACT_BADGE_DEFINITIONS.map((def) => ({
		id: def.id,
		days: def.days,
		title: def.title,
		description: def.description,
		points: def.points,
		earned: false,
		unlockedEatDate: null
	}));
	return {
		contactKey,
		number,
		displayName: displayName || number,
		tag,
		currentStreak: 0,
		longestStreak: 0,
		totalConnectedDays: 0,
		totalConnectedCalls: 0,
		quickCallbacksCount: 0,
		taggedOrNotedCallsCount: 0,
		lastConnectedDate: null,
		currentStreakStartDate: null,
		milestoneRuns: [],
		contactScore: 0,
		unlockedMilestones: [],
		nextMilestoneDays: CONTACT_MILESTONE_DAYS[0],
		daysToNextMilestone: CONTACT_MILESTONE_DAYS[0],
		statusHeadline: "No streak yet",
		statusSubtext: "Call or answer (incoming or outgoing) to start",
		badges,
		earnedBadgesCount: 0
	};
}
function computeContactStatuses(calls, contacts, quickCallbackWindowMinutes, nowMs = Date.now()) {
	const todayEat = toEatDateString(nowMs);
	const windowMs = Math.max(1, quickCallbackWindowMinutes) * 6e4;
	const buckets = /* @__PURE__ */ new Map();
	const ensureBucket = (contactKey, fallbackNumber) => {
		let bucket = buckets.get(contactKey);
		if (!bucket) {
			bucket = {
				contactKey,
				number: fallbackNumber,
				latestCallName: "",
				latestCallTimestamp: -1,
				dayDirections: /* @__PURE__ */ new Map(),
				totalConnectedCalls: 0,
				taggedOrNotedCallsCount: 0,
				missedCalls: [],
				outgoingCalls: []
			};
			buckets.set(contactKey, bucket);
		}
		return bucket;
	};
	Object.values(contacts).forEach((profile) => {
		const key = profile.key || getContactKey(profile.number);
		if (!key) return;
		ensureBucket(key, profile.number);
	});
	calls.forEach((call) => {
		if (isHiddenCallerNumber(call.number)) return;
		const key = getContactKey(call.number);
		if (!key) return;
		const bucket = ensureBucket(key, call.number);
		if (call.timestamp >= bucket.latestCallTimestamp) {
			bucket.latestCallTimestamp = call.timestamp;
			bucket.number = call.number || bucket.number;
			if (call.name?.trim()) bucket.latestCallName = call.name.trim();
		} else if (!bucket.latestCallName && call.name?.trim()) bucket.latestCallName = call.name.trim();
		if (!(call.direction === "rejected" || call.direction === "blocked" || call.direction === "voicemail") && (call.tag?.trim() || call.note?.trim())) bucket.taggedOrNotedCallsCount += 1;
		if (call.direction === "missed") bucket.missedCalls.push(call);
		else if (call.direction === "outgoing") bucket.outgoingCalls.push(call);
		if ((call.direction === "incoming" || call.direction === "outgoing") && call.duration > 0) {
			bucket.totalConnectedCalls += 1;
			const eatDate = toEatDateString(call.timestamp);
			const flags = bucket.dayDirections.get(eatDate) ?? {
				incoming: false,
				outgoing: false
			};
			if (call.direction === "incoming") flags.incoming = true;
			if (call.direction === "outgoing") flags.outgoing = true;
			bucket.dayDirections.set(eatDate, flags);
		}
	});
	const result = {};
	buckets.forEach((bucket, key) => {
		const profile = contacts[key];
		const displayName = profile?.name?.trim() || bucket.latestCallName || profile?.number || bucket.number || key;
		const contactNumber = profile?.number || bucket.number || key;
		const tag = profile?.tag?.trim() || "";
		const qualifyingDates = Array.from(bucket.dayDirections.entries()).filter(([, flags]) => flags.incoming || flags.outgoing).map(([date]) => date).sort();
		let longestStreak = 0;
		let run = 0;
		let runStartDate = null;
		let prevDate = null;
		const milestoneDates = /* @__PURE__ */ new Map();
		const milestoneRuns = [];
		const seenRunMilestones = /* @__PURE__ */ new Set();
		qualifyingDates.forEach((date) => {
			if (prevDate && eatDateDiffDays(prevDate, date) === 1) run += 1;
			else {
				run = 1;
				runStartDate = date;
			}
			if (run > longestStreak) longestStreak = run;
			if (runStartDate) {
				for (const m of CONTACT_MILESTONE_DAYS) if (run >= m) {
					if (!milestoneDates.has(m)) milestoneDates.set(m, date);
					const runKey = `${m}:${runStartDate}`;
					if (!seenRunMilestones.has(runKey)) {
						seenRunMilestones.add(runKey);
						milestoneRuns.push({
							days: m,
							streakStartDate: runStartDate,
							reachedDate: date
						});
					}
				}
			}
			prevDate = date;
		});
		const lastConnectedDate = qualifyingDates.length > 0 ? qualifyingDates[qualifyingDates.length - 1] : null;
		let currentStreak = 0;
		let currentStreakStartDate = null;
		if (lastConnectedDate) {
			const diffToToday = eatDateDiffDays(lastConnectedDate, todayEat);
			if (Number.isFinite(diffToToday) && (diffToToday === 0 || diffToToday === 1)) {
				currentStreak = run;
				currentStreakStartDate = runStartDate;
			}
		}
		let quickCallbacksCount = 0;
		if (bucket.missedCalls.length > 0 && bucket.outgoingCalls.length > 0) {
			const missedSorted = [...bucket.missedCalls].sort((a, b) => a.timestamp - b.timestamp);
			const outgoingSorted = [...bucket.outgoingCalls].sort((a, b) => a.timestamp - b.timestamp);
			const matchedMissed = /* @__PURE__ */ new Set();
			outgoingSorted.forEach((out) => {
				for (let i = missedSorted.length - 1; i >= 0; i -= 1) {
					const m = missedSorted[i];
					if (matchedMissed.has(m.id)) continue;
					if (m.timestamp < out.timestamp && out.timestamp - m.timestamp <= windowMs) {
						matchedMissed.add(m.id);
						quickCallbacksCount += 1;
						break;
					}
				}
			});
		}
		const badges = CONTACT_BADGE_DEFINITIONS.map((def) => {
			const earned = longestStreak >= def.days;
			return {
				id: def.id,
				days: def.days,
				title: def.title,
				description: def.description,
				points: def.points,
				earned,
				unlockedEatDate: earned ? milestoneDates.get(def.days) ?? lastConnectedDate : null
			};
		});
		const unlockedMilestones = badges.filter((b) => b.earned).map((b) => b.days);
		const milestonePoints = badges.reduce((sum, b) => sum + (b.earned ? b.points : 0), 0);
		const totalConnectedDays = qualifyingDates.length;
		const contactScore = totalConnectedDays * CONTACT_POINTS_CONFIG.CONNECTED_DAY + quickCallbacksCount * CONTACT_POINTS_CONFIG.QUICK_CALLBACK + bucket.taggedOrNotedCallsCount * CONTACT_POINTS_CONFIG.CALL_TAG_OR_NOTE + milestonePoints;
		const nextMilestoneDays = CONTACT_MILESTONE_DAYS.find((m) => m > currentStreak) ?? null;
		const daysToNextMilestone = nextMilestoneDays !== null ? Math.max(0, nextMilestoneDays - currentStreak) : 0;
		const highestEarnedBadge = [...badges].reverse().find((b) => b.earned) ?? null;
		const highestCurrentBadge = [...badges].reverse().find((b) => currentStreak >= b.days) ?? null;
		let statusHeadline = "No streak yet";
		let statusSubtext = "Call or answer (incoming or outgoing) to start";
		if (currentStreak >= 3) {
			statusHeadline = `You made ${currentStreak} days!`;
			statusSubtext = highestCurrentBadge ? `Active ${currentStreak}-day streak · ${highestCurrentBadge.title}` : `Active ${currentStreak}-day streak`;
		} else if (currentStreak > 0) {
			const needed = 3 - currentStreak;
			statusHeadline = `${currentStreak} day${currentStreak === 1 ? "" : "s"} active`;
			statusSubtext = `${needed} more day${needed === 1 ? "" : "s"} to unlock 3 Days Connected`;
		} else if (longestStreak >= 3) {
			statusHeadline = `Best: ${longestStreak} days`;
			statusSubtext = highestEarnedBadge ? `${highestEarnedBadge.title} earned · Call today to restart` : "Streak paused · Call today to restart";
		} else if (totalConnectedDays > 0) {
			statusHeadline = `${totalConnectedDays} connected day${totalConnectedDays === 1 ? "" : "s"}`;
			statusSubtext = "Call consecutive days to unlock 3 Days Connected";
		}
		result[key] = {
			contactKey: key,
			number: contactNumber,
			displayName,
			tag,
			currentStreak,
			longestStreak,
			totalConnectedDays,
			totalConnectedCalls: bucket.totalConnectedCalls,
			quickCallbacksCount,
			taggedOrNotedCallsCount: bucket.taggedOrNotedCallsCount,
			lastConnectedDate,
			currentStreakStartDate,
			milestoneRuns,
			contactScore,
			unlockedMilestones,
			nextMilestoneDays,
			daysToNextMilestone,
			statusHeadline,
			statusSubtext,
			badges,
			earnedBadgesCount: unlockedMilestones.length
		};
	});
	return result;
}
function reconcileContactMilestones(contactStatuses, existingMilestones, existingHistory, nowMs = Date.now()) {
	const todayEat = toEatDateString(nowMs);
	const byId = /* @__PURE__ */ new Map();
	existingMilestones.forEach((m) => {
		if (m && m.id) byId.set(m.id, m);
	});
	const existingPointIds = new Set(existingHistory.map((item) => item.id));
	const newPointEntries = [];
	const newlyUnlocked = [];
	const badgeDefByDays = new Map(CONTACT_BADGE_DEFINITIONS.map((d) => [d.days, d]));
	Object.values(contactStatuses).forEach((status) => {
		if (!status.milestoneRuns || status.milestoneRuns.length === 0) return;
		const pendingForContact = [];
		status.milestoneRuns.forEach((run) => {
			const def = badgeDefByDays.get(run.days);
			if (!def) return;
			const milestoneId = `${status.contactKey}:${run.days}:${run.streakStartDate}`;
			const legacyPointId = `contact_milestone:${status.contactKey}:${run.days}`;
			const runPointId = `contact_milestone:${status.contactKey}:${run.days}:${run.streakStartDate}`;
			const hasLegacyPoint = existingPointIds.has(legacyPointId);
			const hasRunPoint = existingPointIds.has(runPointId);
			const parsedUtc = parseEatDateToUtcMidnight(run.reachedDate);
			const reachedTs = parsedUtc !== null ? parsedUtc + 432e5 - EAT_UTC_OFFSET_MS : nowMs;
			if (!hasLegacyPoint && !hasRunPoint && !byId.has(milestoneId)) {
				existingPointIds.add(runPointId);
				newPointEntries.push({
					id: runPointId,
					reason: "contact_milestone",
					points: def.points,
					label: `${def.days}-day streak (${status.displayName})`,
					timestamp: reachedTs,
					eatDate: run.reachedDate,
					meta: status.contactKey
				});
			}
			if (byId.has(milestoneId)) return;
			const diffFromToday = eatDateDiffDays(run.reachedDate, todayEat);
			const isRecentOrActive = status.currentStreak > 0 && status.currentStreakStartDate === run.streakStartDate && Number.isFinite(diffFromToday) && diffFromToday <= 1;
			const legacyEntry = hasLegacyPoint ? existingHistory.find((item) => item.id === legacyPointId) : void 0;
			const record = {
				id: milestoneId,
				contactKey: status.contactKey,
				days: run.days,
				streakStartDate: run.streakStartDate,
				reachedDate: run.reachedDate,
				badgeId: def.id,
				badgeTitle: def.title,
				points: def.points,
				awardedAt: legacyEntry?.timestamp ?? reachedTs,
				celebratedAt: hasLegacyPoint ? legacyEntry?.timestamp ?? reachedTs : isRecentOrActive ? null : nowMs
			};
			byId.set(milestoneId, record);
			newlyUnlocked.push(record);
			if (record.celebratedAt === null) pendingForContact.push(record);
		});
		if (pendingForContact.length > 1) {
			pendingForContact.sort((a, b) => b.days - a.days);
			for (let i = 1; i < pendingForContact.length; i += 1) {
				const lower = pendingForContact[i];
				const updated = {
					...lower,
					celebratedAt: nowMs
				};
				byId.set(lower.id, updated);
			}
		}
	});
	const milestones = Array.from(byId.values()).sort((a, b) => b.awardedAt - a.awardedAt || b.days - a.days);
	if (newPointEntries.length === 0) return {
		milestones,
		newlyUnlocked,
		history: existingHistory,
		addedPoints: []
	};
	const { merged, added } = mergePointsHistory(existingHistory, newPointEntries);
	return {
		milestones,
		newlyUnlocked,
		history: merged,
		addedPoints: added
	};
}
// src/lib/security.ts
var PIN_HASH_PREFIX = "pbkdf2-sha256";
var PIN_PBKDF2_ITERATIONS = 15e4;
var PIN_SALT_BYTES = 16;
var PIN_KEY_BITS = 256;
function isWebCryptoAvailable() {
	return typeof crypto !== "undefined" && Boolean(crypto.subtle) && typeof crypto.getRandomValues === "function";
}
function bytesToHex(bytes) {
	return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}
function hexToBytes(hex) {
	if (!/^[0-9a-f]+$/i.test(hex) || hex.length % 2 !== 0) return null;
	const out = new Uint8Array(hex.length / 2);
	for (let i = 0; i < out.length; i += 1) out[i] = Number.parseInt(hex.slice(i * 2, i * 2 + 2), 16);
	return out;
}
function isValidPinHash(expectedHash) {
	if (!expectedHash || typeof expectedHash !== "string") return false;
	const parts = expectedHash.split(":");
	if (parts.length !== 4 || parts[0] !== PIN_HASH_PREFIX) return false;
	const iterations = Number(parts[1]);
	if (!Number.isInteger(iterations) || iterations < PIN_PBKDF2_ITERATIONS) return false;
	if (!/^[0-9a-f]{32}$/i.test(parts[2])) return false;
	if (!/^[0-9a-f]{64}$/i.test(parts[3])) return false;
	return true;
}
async function derivePinBits(pin, salt, iterations) {
	const encoded = new TextEncoder().encode(pin);
	const keyMaterial = await crypto.subtle.importKey("raw", encoded, "PBKDF2", false, ["deriveBits"]);
	const saltCopy = new Uint8Array(salt.byteLength);
	saltCopy.set(salt);
	const derived = await crypto.subtle.deriveBits({
		name: "PBKDF2",
		salt: saltCopy,
		iterations,
		hash: "SHA-256"
	}, keyMaterial, PIN_KEY_BITS);
	return new Uint8Array(derived);
}
async function hashPin(pin) {
	const clean = pin.trim();
	if (!/^\d{4}$/.test(clean)) throw new Error("Screen lock PIN must be exactly 4 digits.");
	if (!isWebCryptoAvailable()) throw new Error("Web Crypto is unavailable in this browser context. Screen lock PIN cannot be enabled.");
	const salt = new Uint8Array(PIN_SALT_BYTES);
	crypto.getRandomValues(salt);
	const derived = await derivePinBits(clean, salt, PIN_PBKDF2_ITERATIONS);
	return `${PIN_HASH_PREFIX}:${PIN_PBKDF2_ITERATIONS}:${bytesToHex(salt)}:${bytesToHex(derived)}`;
}
async function verifyPin(pin, expectedHash) {
	const clean = pin.trim();
	if (!/^\d{4}$/.test(clean)) return false;
	if (!expectedHash || !isValidPinHash(expectedHash)) return false;
	if (!isWebCryptoAvailable()) return false;
	const [, iterStr, saltHex, hashHex] = expectedHash.split(":");
	const iterations = Number(iterStr);
	const salt = hexToBytes(saltHex);
	const expectedBytes = hexToBytes(hashHex);
	if (!salt || !expectedBytes || expectedBytes.length !== PIN_KEY_BITS / 8) return false;
	try {
		const computed = await derivePinBits(clean, salt, iterations);
		if (computed.length !== expectedBytes.length) return false;
		let diff = 0;
		for (let i = 0; i < computed.length; i += 1) diff |= computed[i] ^ expectedBytes[i];
		return diff === 0;
	} catch {
		return false;
	}
}
function getPinLockoutDelayMs(failedAttempts) {
	if (failedAttempts < 5) return 0;
	if (failedAttempts === 5) return 3e4;
	if (failedAttempts === 6) return 6e4;
	if (failedAttempts === 7) return 3e5;
	return 9e5;
}
function readPinLockoutState(storageKey) {
	try {
		const raw = localStorage.getItem(storageKey);
		if (!raw) return {
			failedAttempts: 0,
			lockUntil: 0
		};
		const parsed = JSON.parse(raw);
		return {
			failedAttempts: typeof parsed?.failedAttempts === "number" && parsed.failedAttempts >= 0 ? Math.floor(parsed.failedAttempts) : 0,
			lockUntil: typeof parsed?.lockUntil === "number" && parsed.lockUntil > 0 ? Math.floor(parsed.lockUntil) : 0
		};
	} catch {
		return {
			failedAttempts: 0,
			lockUntil: 0
		};
	}
}
function writePinLockoutState(storageKey, state) {
	try {
		localStorage.setItem(storageKey, JSON.stringify(state));
	} catch {}
}
function clearPinLockoutState(storageKey) {
	try {
		localStorage.removeItem(storageKey);
	} catch {}
}
function formatDisplayNameOrPhone(name, number) {
	const cleanName = name?.trim();
	if (!cleanName) return number.trim();
	const nameDigits = cleanName.replace(/\D/g, "");
	const numDigits = number.replace(/\D/g, "");
	if (cleanName === number.trim() || nameDigits.length >= 6 && nameDigits === numDigits) return number.trim();
	return cleanName;
}
function sanitizeSocialUsername(raw) {
	return raw.trim().replace(/^https?:\/\/(?:www\.)?(?:t\.me|telegram\.me|telegram\.dog|instagram\.com|instagr\.am)\//i, "").replace(/^(?:t\.me|telegram\.me|instagram\.com)\//i, "").split(/[?#]/)[0].replace(/\/+$/, "").replace(/^@+/, "").replace(/[^a-zA-Z0-9_.]/g, "").slice(0, 64);
}
var MS_PER_DAY = 864e5;
function median(values) {
	if (values.length === 0) return 0;
	const sorted = [...values].sort((a, b) => a - b);
	const mid = Math.floor(sorted.length / 2);
	return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}
/**
* Returns the Monday 00:00 East Africa Time (UTC+3) YYYY-MM-DD key
* for the week containing `nowMs`.
*/
function getEatWeekKey(nowMs = Date.now()) {
	const shifted = new Date(nowMs + EAT_UTC_OFFSET_MS);
	const daysSinceMonday = (shifted.getUTCDay() + 6) % 7;
	return toEatDateString(Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate() - daysSinceMonday) - EAT_UTC_OFFSET_MS);
}
/**
* Strict Step 15 rhythm calculation:
* Only answered incoming/outgoing calls (duration > 0), requiring at least
* 4 answered calls across at least 3 distinct EAT days.
* Returns null if the contact does not have an established rhythm yet.
*/
function typicalIntervalDays(calls) {
	const answered = calls.filter((c) => (c.direction === "incoming" || c.direction === "outgoing") && c.duration > 0);
	if (answered.length < 4) return null;
	const distinctDays = Array.from(new Set(answered.map((c) => toEatDateString(c.timestamp)))).sort();
	if (distinctDays.length < 3) return null;
	const gaps = [];
	for (let i = 1; i < distinctDays.length; i += 1) {
		const diff = eatDateDiffDays(distinctDays[i - 1], distinctDays[i]);
		if (Number.isFinite(diff) && diff >= 1) gaps.push(diff);
	}
	if (gaps.length === 0) return null;
	const value = median(gaps);
	return Math.max(1, Math.round(value));
}
function tagPriorityWeight(tag) {
	const lower = tag.trim().toLowerCase();
	if (!lower) return 4;
	if (lower.includes("family")) return 18;
	if (lower.includes("friend")) return 14;
	if (lower.includes("business") || lower.includes("work") || lower.includes("coworker")) return 6;
	return 8;
}
function quietContactsAnalysis(calls, options = {}) {
	const todayEat = toEatDateString((options.now ?? /* @__PURE__ */ new Date()).getTime());
	const contactsMap = options.contacts ?? {};
	const favSet = new Set((options.favorites ?? []).map((f) => getContactKey(f)));
	const maxIntervalDays = options.maxIntervalDays ?? 45;
	const byContact = /* @__PURE__ */ new Map();
	calls.forEach((call) => {
		if (isHiddenCallerNumber(call.number)) return;
		if (call.direction !== "incoming" && call.direction !== "outgoing" || call.duration <= 0) return;
		const key = getContactKey(call.number);
		if (!key) return;
		const list = byContact.get(key) ?? [];
		list.push(call);
		byContact.set(key, list);
	});
	const active = [];
	const dormant = [];
	byContact.forEach((answeredCalls, contactKey) => {
		const sorted = [...answeredCalls].sort((a, b) => a.timestamp - b.timestamp);
		const lastCall = sorted[sorted.length - 1];
		const lastTimestamp = lastCall.timestamp;
		const rawDiff = eatDateDiffDays(toEatDateString(lastTimestamp), todayEat);
		const daysSinceLast = Number.isFinite(rawDiff) ? Math.max(0, rawDiff) : 0;
		const profile = contactsMap[contactKey];
		const namedCall = [...sorted].reverse().find((c) => c.name?.trim());
		const number = profile?.number || lastCall.number;
		const displayName = profile?.name?.trim() || namedCall?.name?.trim() || "";
		const tag = profile?.tag?.trim() || "";
		const isFavorite = favSet.has(contactKey);
		const rhythm = typicalIntervalDays(sorted);
		if (daysSinceLast > 90) {
			dormant.push({
				contactKey,
				number,
				name: displayName,
				tag,
				isFavorite,
				typicalIntervalDays: rhythm,
				daysSinceLast,
				overdueDays: rhythm !== null ? Math.max(0, daysSinceLast - rhythm) : daysSinceLast,
				overdueRatio: rhythm !== null ? daysSinceLast / Math.max(1, rhythm) : daysSinceLast / 30,
				lastTimestamp,
				callCount: sorted.length,
				priorityScore: 0,
				isDormant: true
			});
			return;
		}
		if (rhythm !== null) {
			if (rhythm > maxIntervalDays) return;
			if (daysSinceLast <= Math.max(2 * rhythm, 7)) return;
			const overdueDays = Math.max(1, daysSinceLast - rhythm);
			const overdueRatio = daysSinceLast / Math.max(1, rhythm);
			const priorityScore = Math.log1p(sorted.length) * 18 + (isFavorite ? 25 : 0) + tagPriorityWeight(tag) + Math.min(36, overdueRatio * 8);
			active.push({
				contactKey,
				number,
				name: displayName,
				tag,
				isFavorite,
				typicalIntervalDays: rhythm,
				daysSinceLast,
				overdueDays,
				overdueRatio,
				lastTimestamp,
				callCount: sorted.length,
				priorityScore,
				isDormant: false
			});
			return;
		}
		const fallbackThreshold = Math.max(14, Math.min(30, maxIntervalDays));
		if (sorted.length >= 2 && daysSinceLast >= fallbackThreshold) {
			const overdueRatio = daysSinceLast / fallbackThreshold;
			const priorityScore = Math.log1p(sorted.length) * 14 + (isFavorite ? 25 : 0) + tagPriorityWeight(tag) + Math.min(24, overdueRatio * 6);
			active.push({
				contactKey,
				number,
				name: displayName,
				tag,
				isFavorite,
				typicalIntervalDays: null,
				daysSinceLast,
				overdueDays: Math.max(0, daysSinceLast - fallbackThreshold),
				overdueRatio,
				lastTimestamp,
				callCount: sorted.length,
				priorityScore,
				isDormant: false
			});
		}
	});
	active.sort((a, b) => b.priorityScore - a.priorityScore || b.overdueDays - a.overdueDays);
	dormant.sort((a, b) => a.daysSinceLast - b.daysSinceLast);
	return {
		active,
		dormant
	};
}
function quietContacts(calls, now = /* @__PURE__ */ new Date(), maxIntervalDays = 45) {
	return quietContactsAnalysis(calls, {
		now,
		maxIntervalDays
	}).active;
}
function isWithinQuietHours(prefs, now = /* @__PURE__ */ new Date()) {
	if (!prefs.quietHoursEnabled) return false;
	const hour = now.getHours();
	if (prefs.quietStartHour === prefs.quietEndHour) return false;
	if (prefs.quietStartHour < prefs.quietEndHour) return hour >= prefs.quietStartHour && hour < prefs.quietEndHour;
	return hour >= prefs.quietStartHour || hour < prefs.quietEndHour;
}
function quietMessage(contact) {
	const days = contact.daysSinceLast;
	const dayLabel = `Last call ${days} day${days === 1 ? "" : "s"} ago`;
	if (contact.typicalIntervalDays !== null) return `${dayLabel}, usually every ${contact.typicalIntervalDays} day${contact.typicalIntervalDays === 1 ? "" : "s"}`;
	return dayLabel;
}
/**
* Finds missed calls within the last 7 days where no later answered incoming or outgoing call
* happened with the same contact, excluding dismissed call IDs and rejected/blocked/voicemail calls.
*/
function unreturnedMissedCalls(calls, dismissedIds = /* @__PURE__ */ new Set(), now = /* @__PURE__ */ new Date(), maxAgeDays = 7) {
	const nowMs = now.getTime();
	const maxAgeMs = maxAgeDays * MS_PER_DAY;
	const latestAnsweredByContact = /* @__PURE__ */ new Map();
	const latestMissedByContact = /* @__PURE__ */ new Map();
	calls.forEach((call) => {
		if (isHiddenCallerNumber(call.number)) return;
		const key = normaliseEthPhone(call.number);
		if (!key) return;
		if (call.direction === "outgoing" || call.direction === "incoming" && call.duration > 0) {
			const prev = latestAnsweredByContact.get(key) ?? 0;
			if (call.timestamp > prev) latestAnsweredByContact.set(key, call.timestamp);
		} else if (call.direction === "missed" && !dismissedIds.has(call.id)) {
			const prev = latestMissedByContact.get(key);
			if (!prev || call.timestamp > prev.timestamp) latestMissedByContact.set(key, call);
		}
	});
	const pending = [];
	latestMissedByContact.forEach((missedCall, key) => {
		if (nowMs - missedCall.timestamp > maxAgeMs) return;
		const answeredAfter = latestAnsweredByContact.get(key) ?? 0;
		if (missedCall.timestamp > answeredAfter) pending.push(missedCall);
	});
	return pending.sort((a, b) => b.timestamp - a.timestamp);
}
function formatCompactTalkAvg(seconds) {
	const rounded = Math.max(1, Math.round(seconds));
	if (rounded < 60) return `${rounded}s`;
	const mins = Math.round(rounded / 60);
	if (mins < 60) return `${mins}m`;
	const hrs = Math.floor(mins / 60);
	const rem = mins % 60;
	return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
}
var SPAM_TAG_RE = /^(spam|scam|telemarketer|robocall|fraud|junk)$/i;
function isSpamTag(tag) {
	if (!tag) return false;
	return SPAM_TAG_RE.test(tag.trim());
}
/**
* Identifies callers that are explicitly tagged as Spam/Scam/Telemarketer as well as
* unsaved unknown numbers with repeated short-ring ("flash") attempts and zero real talks.
*/
function detectSpamOrFlashCallers(calls, contacts = {}) {
	const spamKeys = /* @__PURE__ */ new Set();
	const flashKeys = /* @__PURE__ */ new Set();
	const statsByKey = /* @__PURE__ */ new Map();
	Object.values(contacts).forEach((profile) => {
		if (isSpamTag(profile.tag)) {
			const k = profile.key || getContactKey(profile.number);
			if (k) spamKeys.add(k);
		}
	});
	calls.forEach((call) => {
		if (isHiddenCallerNumber(call.number)) return;
		const key = getContactKey(call.number);
		if (!key) return;
		if (isSpamTag(call.tag)) spamKeys.add(key);
		const saved = contacts[key];
		const hasSavedName = Boolean(saved && !isSpamTag(saved.tag));
		const entry = statsByKey.get(key) ?? {
			total: 0,
			shortOrMissed: 0,
			realTalks: 0,
			hasSavedName
		};
		entry.total += 1;
		if (hasSavedName) entry.hasSavedName = true;
		if (call.direction === "missed" || call.direction === "rejected" || call.direction === "blocked" || call.direction === "incoming" && call.duration <= 3) entry.shortOrMissed += 1;
		if ((call.direction === "incoming" || call.direction === "outgoing") && call.duration > 10) entry.realTalks += 1;
		statsByKey.set(key, entry);
	});
	statsByKey.forEach((stat, key) => {
		if (spamKeys.has(key)) return;
		if (!stat.hasSavedName && stat.total >= 2 && stat.realTalks === 0 && stat.shortOrMissed === stat.total) flashKeys.add(key);
	});
	return {
		spamKeys,
		flashKeys,
		allKeys: /* @__PURE__ */ new Set([...spamKeys, ...flashKeys])
	};
}
/**
* Groups unreturned missed calls per contact, counts repeat attempts since the last answered call,
* attaches a historical talk-pattern hint (regular talker vs likely flash/beeper vs new caller),
* excludes spam-tagged callers, and sorts by urgency.
*/
function triageUnreturnedMissedCalls(calls, dismissedIds = /* @__PURE__ */ new Set(), favorites = /* @__PURE__ */ new Set(), now = /* @__PURE__ */ new Date(), maxAgeDays = 7, contacts = {}) {
	const nowMs = now.getTime();
	const maxAgeMs = maxAgeDays * MS_PER_DAY;
	const latestAnsweredByContact = /* @__PURE__ */ new Map();
	const missedAttemptsByContact = /* @__PURE__ */ new Map();
	const historyStatsByContact = /* @__PURE__ */ new Map();
	calls.forEach((call) => {
		if (isHiddenCallerNumber(call.number)) return;
		const key = normaliseEthPhone(call.number);
		if (!key) return;
		const stats = historyStatsByContact.get(key) ?? {
			totalCalls: 0,
			answeredCount: 0,
			answeredDuration: 0
		};
		stats.totalCalls += 1;
		if (call.direction === "outgoing" || call.direction === "incoming" && call.duration > 0) {
			const prev = latestAnsweredByContact.get(key) ?? 0;
			if (call.timestamp > prev) latestAnsweredByContact.set(key, call.timestamp);
			if (call.duration > 0) {
				stats.answeredCount += 1;
				stats.answeredDuration += call.duration;
			}
		} else if (call.direction === "missed" && !dismissedIds.has(call.id)) {
			const list = missedAttemptsByContact.get(key) ?? [];
			list.push(call);
			missedAttemptsByContact.set(key, list);
		}
		historyStatsByContact.set(key, stats);
	});
	const normalizedFavs = /* @__PURE__ */ new Set();
	favorites.forEach((fav) => {
		normalizedFavs.add(fav);
		const k = getContactKey(fav);
		if (k) normalizedFavs.add(k);
	});
	const items = [];
	missedAttemptsByContact.forEach((attempts, key) => {
		const answeredAfter = latestAnsweredByContact.get(key) ?? 0;
		const unreturned = attempts.filter((c) => c.timestamp > answeredAfter && nowMs - c.timestamp <= maxAgeMs).sort((a, b) => b.timestamp - a.timestamp);
		if (unreturned.length === 0) return;
		const latest = unreturned[0];
		const savedProfile = contacts[getContactKey(latest.number)];
		if (isSpamTag(latest.tag) || isSpamTag(savedProfile?.tag) || unreturned.some((c) => isSpamTag(c.tag))) return;
		const attemptCount = unreturned.length;
		const isVip = normalizedFavs.has(latest.number) || normalizedFavs.has(key);
		const stats = historyStatsByContact.get(key);
		const avgTalkSeconds = stats && stats.answeredCount > 0 ? Math.round(stats.answeredDuration / stats.answeredCount) : null;
		let patternHint;
		let patternLabel;
		if (attemptCount >= 2) {
			patternHint = "urgent-repeat";
			patternLabel = avgTalkSeconds !== null && avgTalkSeconds >= 30 ? `Usually talks ${formatCompactTalkAvg(avgTalkSeconds)}` : "Called multiple times";
		} else if (stats && stats.answeredCount >= 2 && avgTalkSeconds !== null && avgTalkSeconds >= 30) {
			patternHint = "regular-talker";
			patternLabel = `Usually talks ${formatCompactTalkAvg(avgTalkSeconds)}`;
		} else if (stats && stats.totalCalls >= 2 && (stats.answeredCount === 0 || avgTalkSeconds !== null && avgTalkSeconds < 15)) {
			patternHint = "short-flash";
			patternLabel = "Short rings · likely flash";
		} else {
			patternHint = "new-number";
			patternLabel = stats && stats.totalCalls <= 1 ? "First-time caller" : "Infrequent caller";
		}
		items.push({
			latest,
			contactKey: key,
			attemptCount,
			attemptIds: unreturned.map((c) => c.id),
			attemptTimestamps: unreturned.map((c) => c.timestamp),
			isVip,
			urgent: attemptCount >= 2 || isVip,
			avgTalkSeconds,
			patternHint,
			patternLabel
		});
	});
	return items.sort((a, b) => {
		const aPriority = (a.attemptCount >= 2 ? 2 : 0) + (a.isVip ? 1 : 0);
		const bPriority = (b.attemptCount >= 2 ? 2 : 0) + (b.isVip ? 1 : 0);
		if (aPriority !== bPriority) return bPriority - aPriority;
		if (a.attemptCount !== b.attemptCount) return b.attemptCount - a.attemptCount;
		return b.latest.timestamp - a.latest.timestamp;
	});
}
/**
* Finds recent incoming or missed calls where the contact called back after
* at least `minGapDays` (default 30 days) since your immediately preceding call with them.
*/
function findLongGapReturnCalls(calls, options = {}) {
	const nowMs = (options.now ?? /* @__PURE__ */ new Date()).getTime();
	const minGapDays = Math.max(7, Math.round(options.minGapDays ?? 30));
	const cutoffMs = nowMs - Math.max(1, Math.round(options.maxAgeDays ?? 7)) * MS_PER_DAY;
	const contactsMap = options.contacts ?? {};
	const favSet = new Set((options.favorites ?? []).map((f) => getContactKey(f)));
	const byContact = /* @__PURE__ */ new Map();
	calls.forEach((call) => {
		if (isHiddenCallerNumber(call.number)) return;
		const key = getContactKey(call.number);
		if (!key) return;
		const list = byContact.get(key) ?? [];
		list.push(call);
		byContact.set(key, list);
	});
	const results = [];
	byContact.forEach((contactCalls, contactKey) => {
		if (contactCalls.length < 2) return;
		const sorted = [...contactCalls].sort((a, b) => a.timestamp - b.timestamp);
		if (sorted[sorted.length - 1].timestamp < cutoffMs) return;
		const profile = contactsMap[contactKey];
		const isFavorite = favSet.has(contactKey);
		const namedCall = [...sorted].reverse().find((c) => c.name?.trim());
		const tag = profile?.tag?.trim() || "";
		for (let i = sorted.length - 1; i >= 1; i -= 1) {
			const current = sorted[i];
			if (current.timestamp < cutoffMs) break;
			if (current.direction !== "incoming" && current.direction !== "missed") continue;
			const prev = sorted[i - 1];
			const gapDays = eatDateDiffDays(toEatDateString(prev.timestamp), toEatDateString(current.timestamp));
			if (!Number.isFinite(gapDays) || gapDays < minGapDays) continue;
			results.push({
				id: current.id,
				contactKey,
				number: profile?.number || current.number,
				name: profile?.name?.trim() || current.name?.trim() || namedCall?.name?.trim() || "",
				tag,
				isFavorite,
				direction: current.direction,
				timestamp: current.timestamp,
				duration: current.duration,
				previousTimestamp: prev.timestamp,
				gapDays,
				sim: current.sim
			});
			break;
		}
	});
	return results.sort((a, b) => b.timestamp - a.timestamp);
}
function buildPeriodReport(calls, period, tariffs, now = /* @__PURE__ */ new Date()) {
	const slice = filterByRange(calls, period === "weekly" ? "7d" : "30d", now);
	const totals = computeTotals(slice);
	const top = topByDuration(slice);
	const spendEtb = tariffs ? Number(slice.reduce((sum, c) => sum + estimateCallCostEtb(c, tariffs), 0).toFixed(2)) : 0;
	return {
		period,
		title: period === "weekly" ? "Weekly Call Report (Last 7 Days)" : "Monthly Call Report (Last 30 Days)",
		totalCalls: totals.totalCalls,
		incomingCount: totals.incomingCount,
		outgoingCount: totals.outgoingCount,
		incomingDuration: totals.incomingDuration,
		outgoingDuration: totals.outgoingDuration,
		totalDuration: totals.totalDuration,
		missedCount: totals.missedCount,
		spendEtb,
		topContactName: top ? formatDisplayNameOrPhone(top.name, top.number) : null
	};
}
function formatReportClipboard(report) {
	const lines = [
		`Call Analyzer - ETH — ${report.title}`,
		`• Total calls: ${report.totalCalls} (${report.incomingCount} in / ${report.outgoingCount} out / ${report.missedCount} missed)`,
		`• Talk time: ${formatDuration(report.totalDuration)}`,
		`• Est. spend: ${formatEtb(report.spendEtb)}`
	];
	if (report.topContactName) lines.push(`• Top contact: ${report.topContactName}`);
	return lines.join("\n");
}
// src/lib/homeWidget.ts
function buildHomeWidgetSnapshot(params) {
	const now = params.now ?? /* @__PURE__ */ new Date();
	const billingMode = params.billingMode ?? "per-second";
	const rawEc = formatEthiopianShort(now, uiLangToCalendarLang(params.uiLang));
	const ecDateLabel = params.uiLang === "am" ? `${rawEc} ዓ.ም` : `${rawEc} EC`;
	const unreturnedMissedCount = triageUnreturnedMissedCalls(params.calls, params.dismissedMissedIds, params.favorites ?? /* @__PURE__ */ new Set(), now).length;
	const enabledBundleStatuses = [{
		slot: "SIM 1",
		bundle: params.voiceBundles.sim1
	}, {
		slot: "SIM 2",
		bundle: params.voiceBundles.sim2
	}].filter((entry) => entry.bundle.enabled).map((entry) => computeBundleStatus(entry.slot, entry.bundle, params.calls, billingMode, now.getTime()));
	let bundleStatusLevel = "none";
	let bundleRemainingLabel = translateUi(params.uiLang, "widget.noBundle");
	if (enabledBundleStatuses.length > 0) {
		const active = enabledBundleStatuses.filter((b) => !b.isExpired);
		if (active.length === 0) {
			bundleStatusLevel = "expired";
			bundleRemainingLabel = translateUi(params.uiLang, "widget.expired");
		} else {
			const totalRemainingMin = Math.max(0, Math.round(active.reduce((sum, b) => sum + b.remainingMinutes, 0)));
			bundleStatusLevel = active.some((b) => b.isLowMinutes || b.isExpiringSoon) ? "low" : "ok";
			bundleRemainingLabel = translateUi(params.uiLang, "widget.minLeft", { min: totalRemainingMin });
		}
	}
	return {
		ecDateLabel,
		unreturnedMissedCount,
		missedLabel: translateUi(params.uiLang, "widget.missedLabel"),
		missedValueLabel: unreturnedMissedCount > 0 ? String(unreturnedMissedCount) : translateUi(params.uiLang, "widget.allClear"),
		bundleLabel: translateUi(params.uiLang, "widget.bundleLabel"),
		bundleRemainingLabel,
		bundleStatusLevel,
		lang: params.uiLang,
		isDark: params.isDark,
		updatedAt: now.getTime()
	};
}
function clampMorningSummaryHour(hour) {
	const n = Number(hour);
	if (!Number.isFinite(n)) return 8;
	return Math.max(5, Math.min(12, Math.round(n)));
}
function formatCompactTalkDuration(totalSeconds, lang = "english") {
	const sec = Math.max(0, Math.round(totalSeconds));
	if (sec === 0) return lang === "amharic" ? "0 ደቂቃ" : "0m";
	if (sec < 60) return lang === "amharic" ? `${sec} ሰከንድ` : `${sec}s`;
	const totalMinutes = Math.floor(sec / 60);
	const hours = Math.floor(totalMinutes / 60);
	const mins = totalMinutes % 60;
	if (hours > 0) {
		if (lang === "amharic") return mins > 0 ? `${hours} ሰዓት ${mins} ደቂቃ` : `${hours} ሰዓት`;
		return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
	}
	return lang === "amharic" ? `${mins} ደቂቃ` : `${mins}m`;
}
function toLocalYmd(date) {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
/**
* Builds a privacy-safe summary of yesterday's call activity (local calendar day).
* Never includes contact names or phone numbers.
* Returns null if there were zero calls yesterday so empty days are skipped silently.
*/
function buildYesterdayCallSummary(calls, tariffs, lang = "english", now = /* @__PURE__ */ new Date()) {
	const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
	const yesterdayDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
	const yesterdayStart = yesterdayDate.getTime();
	const dateKey = toLocalYmd(yesterdayDate);
	let totalCalls = 0;
	let incomingCalls = 0;
	let outgoingCalls = 0;
	let missedCalls = 0;
	let totalDurationSec = 0;
	let estimatedCostEtb = 0;
	for (const call of calls) {
		if (call.timestamp < yesterdayStart || call.timestamp >= todayStart) continue;
		totalCalls += 1;
		if (call.direction === "incoming") incomingCalls += 1;
		else if (call.direction === "outgoing") outgoingCalls += 1;
		else if (call.direction === "missed") missedCalls += 1;
		if (call.duration > 0) totalDurationSec += call.duration;
		estimatedCostEtb += estimateCallCostEtb(call, tariffs);
	}
	if (totalCalls === 0) return null;
	const roundedCost = Math.round(estimatedCostEtb * 100) / 100;
	const durationLabel = formatCompactTalkDuration(totalDurationSec, lang);
	if (lang === "amharic") {
		const parts = [totalCalls === 1 ? "1 ጥሪ" : `${totalCalls} ጥሪዎች`, `${durationLabel} ቆይታ`];
		if (roundedCost > 0) parts.push(`~${roundedCost.toFixed(2)} ብር`);
		if (missedCalls > 0) parts.push(`${missedCalls} ያልተመለሰ`);
		return {
			dateKey,
			totalCalls,
			incomingCalls,
			outgoingCalls,
			missedCalls,
			totalDurationSec,
			estimatedCostEtb: roundedCost,
			title: "የትናንት የጥሪ ማጠቃለያ",
			body: parts.join(" · "),
			badgeLabel: "የጠዋት ማጠቃለያ",
			actionLabel: "ትንታኔ ክፈት"
		};
	}
	const parts = [totalCalls === 1 ? "1 call" : `${totalCalls} calls`, `${durationLabel} talk time`];
	if (roundedCost > 0) parts.push(`~${roundedCost.toFixed(2)} ETB`);
	if (missedCalls > 0) parts.push(`${missedCalls} missed`);
	return {
		dateKey,
		totalCalls,
		incomingCalls,
		outgoingCalls,
		missedCalls,
		totalDurationSec,
		estimatedCostEtb: roundedCost,
		title: "Yesterday's Call Summary",
		body: parts.join(" · "),
		badgeLabel: "Morning Digest",
		actionLabel: "Open Analytics"
	};
}
function extractSafeFirstName(rawName) {
	const clean = (rawName ?? "").trim();
	if (!clean || clean.includes("@") || isPhoneLikeName(clean)) return "";
	const first = clean.split(/\s+/)[0] ?? "";
	if (first.length < 2 || first.length > 24) return "";
	return first;
}
/**
* Builds a warm, personalized Ethiopian holiday greeting addressed to the user.
*/
function buildHolidayUserGreeting(holiday, userName, lang = "english") {
	const firstName = extractSafeFirstName(userName);
	const holidayName = holiday.name.trim();
	if (lang === "amharic") return {
		title: firstName ? `መልካም ${holidayName} ${firstName}!` : `መልካም ${holidayName}!`,
		body: "ከ Call Analyzer - ETH ሰላም፣ ጤናና ደስታን እንመኝልዎታለን። ለወዳጆችዎ መልካም ምኞት ለመላክ ይጫኑ።",
		badgeLabel: "የኢትዮጵያ በዓል",
		actionLabel: "ምኞት ላክ"
	};
	return {
		title: firstName ? `Melkam ${holidayName}, ${firstName}!` : `Melkam ${holidayName}!`,
		body: "Wishing you peace, health, and joy from Call Analyzer - ETH. Tap to send warm holiday wishes to your contacts.",
		badgeLabel: "Ethiopian Holiday",
		actionLabel: "Send Wishes"
	};
}
/**
* Computes the local timestamp for a holiday morning greeting (e.g., 8:00 AM on the holiday date).
*/
function computeHolidayMorningTriggerMs(gregorian, hour = 8) {
	const clampedHour = clampMorningSummaryHour(hour);
	return new Date(gregorian.year, gregorian.month - 1, gregorian.day, clampedHour, 0, 0, 0).getTime();
}
// src/lib/firebase.ts
var app = initializeApp(firebase_applet_config_default);
function createResilientFirestore() {
	if (typeof window === "undefined") return getFirestore(app, firebase_applet_config_default.firestoreDatabaseId);
	try {
		return initializeFirestore(app, {
			experimentalAutoDetectLongPolling: true,
			localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() })
		}, firebase_applet_config_default.firestoreDatabaseId);
	} catch {
		try {
			return initializeFirestore(app, { experimentalAutoDetectLongPolling: true }, firebase_applet_config_default.firestoreDatabaseId);
		} catch {
			return getFirestore(app, firebase_applet_config_default.firestoreDatabaseId);
		}
	}
}
var db = createResilientFirestore();
var auth = getAuth(app);
var googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });
/**
* Opens the OAuth popup synchronously inside the user's click event before
* Firebase Auth runs async _initialize() / _getRedirectUrl() network calls.
* Prevents Safari, Firefox, mobile browsers, and slow-network Chrome sessions
* from losing transient user activation and failing with auth/popup-blocked.
*/
async function signInWithGooglePopupSync() {
	const isIOSStandalone = typeof navigator !== "undefined" && Boolean(navigator.standalone);
	if (typeof window === "undefined" || isIOSStandalone) return signInWithPopup(auth, googleProvider);
	const width = 500;
	const height = 620;
	const left = Math.max(Math.round((window.screen.availWidth - width) / 2), 0);
	const features = `location=yes,resizable=yes,statusbar=yes,toolbar=no,scrollbars=yes,width=${width},height=${height},top=${Math.max(Math.round((window.screen.availHeight - height) / 2), 0)},left=${left}`;
	let preOpened = null;
	try {
		preOpened = window.open("", "call_analyzer_google_auth", features);
	} catch {
		preOpened = null;
	}
	if (!preOpened) return signInWithPopup(auth, googleProvider);
	try {
		const popupDoc = preOpened.document;
		popupDoc.title = "Connecting to Google…";
		if (popupDoc.body) {
			popupDoc.body.style.margin = "0";
			popupDoc.body.style.minHeight = "100vh";
			popupDoc.body.style.display = "flex";
			popupDoc.body.style.alignItems = "center";
			popupDoc.body.style.justifyContent = "center";
			popupDoc.body.style.background = "#111214";
			popupDoc.body.style.color = "#ffffff";
			popupDoc.body.style.fontFamily = "system-ui, -apple-system, sans-serif";
			const label = popupDoc.createElement("div");
			label.textContent = "Connecting to Google Sign-In…";
			label.style.fontSize = "15px";
			label.style.fontWeight = "600";
			popupDoc.body.replaceChildren(label);
		}
	} catch {}
	const originalOpen = window.open;
	let handedOff = false;
	let restored = false;
	const restoreOpen = () => {
		if (restored) return;
		restored = true;
		if (window.open === wrappedOpen) window.open = originalOpen;
	};
	const wrappedOpen = (url, target, windowFeatures) => {
		const urlStr = url ? String(url) : "";
		if (!handedOff && (urlStr.includes("/__/auth/handler") || urlStr.includes("/emulator/auth/handler"))) {
			handedOff = true;
			restoreOpen();
			if (!preOpened.closed) try {
				preOpened.location.replace(urlStr);
				preOpened.focus();
			} catch {
				try {
					preOpened.location.href = urlStr;
				} catch {}
			}
			return preOpened;
		}
		return originalOpen.call(window, url, target, windowFeatures);
	};
	window.open = wrappedOpen;
	const safetyTimer = window.setTimeout(restoreOpen, 15e3);
	try {
		return await signInWithPopup(auth, googleProvider);
	} finally {
		window.clearTimeout(safetyTimer);
		restoreOpen();
		if (!handedOff && !preOpened.closed) try {
			preOpened.close();
		} catch {}
	}
}
var OperationType = /* @__PURE__ */ function(OperationType) {
	OperationType["CREATE"] = "create";
	OperationType["UPDATE"] = "update";
	OperationType["DELETE"] = "delete";
	OperationType["LIST"] = "list";
	OperationType["GET"] = "get";
	OperationType["WRITE"] = "write";
	return OperationType;
}({});
function isFirestoreOfflineError(error) {
	const code = typeof error?.code === "string" ? error.code.toLowerCase() : "";
	const message = (error instanceof Error ? error.message : String(error ?? "")).toLowerCase();
	if (code === "permission-denied" || message.includes("missing or insufficient permissions")) return false;
	if (code === "unavailable" || code === "firestore/unavailable" || message.includes("client is offline") || message.includes("could not reach cloud firestore backend") || message.includes("network-request-failed") || message.includes("err_internet_disconnected")) return true;
	if (typeof navigator !== "undefined" && navigator.onLine === false) return true;
	return false;
}
function handleFirestoreError(error, operationType, path) {
	const errInfo = {
		error: error instanceof Error ? error.message : String(error),
		authInfo: {
			userId: auth.currentUser?.uid,
			email: auth.currentUser?.email,
			emailVerified: auth.currentUser?.emailVerified,
			isAnonymous: auth.currentUser?.isAnonymous,
			tenantId: auth.currentUser?.tenantId,
			providerInfo: auth.currentUser?.providerData?.map((provider) => ({
				providerId: provider.providerId,
				email: provider.email
			})) ?? []
		},
		operationType,
		path
	};
	console.error("Firestore Error: ", JSON.stringify(errInfo));
	throw new Error(JSON.stringify(errInfo));
}
function hasValidFirebaseConfig(cfg = firebase_applet_config_default) {
	const projectId = (cfg.projectId ?? "").trim();
	const apiKey = (cfg.apiKey ?? "").trim();
	const databaseId = (cfg.firestoreDatabaseId ?? "").trim();
	return projectId.length > 0 && projectId !== "remixed-project-id" && apiKey.length > 0 && databaseId.length > 0;
}
async function isFirestoreDatabaseMisconfigured() {
	if (!hasValidFirebaseConfig()) return true;
	if (typeof fetch !== "function") return false;
	if (typeof navigator !== "undefined" && navigator.onLine === false) return false;
	const controller = new AbortController();
	const timeout = window.setTimeout(() => controller.abort(), 5e3);
	try {
		const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(firebase_applet_config_default.projectId)}/databases/${encodeURIComponent(firebase_applet_config_default.firestoreDatabaseId)}/documents/test/connection`;
		const res = await fetch(url, {
			method: "GET",
			mode: "cors",
			cache: "no-store",
			signal: controller.signal
		});
		return res.status === 400 || res.status === 404;
	} catch {
		return false;
	} finally {
		window.clearTimeout(timeout);
	}
}
async function testConnection() {
	if (typeof window === "undefined") return;
	if (!hasValidFirebaseConfig()) {
		console.error("Please check your Firebase configuration.");
		return;
	}
	if (typeof navigator !== "undefined" && navigator.onLine === false) return;
	const probeServerOnce = async () => {
		try {
			await getDocFromServer(doc(db, "test", "connection"));
			return "ok";
		} catch (error) {
			if (error instanceof Error && error.message.includes("the client is offline")) return "offline";
			return "ok";
		}
	};
	if (await probeServerOnce() === "ok") return;
	if (typeof navigator !== "undefined" && navigator.onLine === false) return;
	await new Promise((resolve) => window.setTimeout(resolve, 4e3));
	if (typeof navigator !== "undefined" && navigator.onLine === false) return;
	if (await probeServerOnce() === "ok") return;
	if (await isFirestoreDatabaseMisconfigured()) console.error("Please check your Firebase configuration.");
}
if (typeof window !== "undefined") window.setTimeout(() => {
	testConnection();
}, 2500);
var utf8Encoder$1 = new TextEncoder();
function clampStr(val, maxBytes) {
	if (!val || maxBytes <= 0) return "";
	if (utf8Encoder$1.encode(val).length <= maxBytes) return val;
	let out = "";
	let byteCount = 0;
	for (const ch of val) {
		const chBytes = utf8Encoder$1.encode(ch).length;
		if (byteCount + chBytes > maxBytes) break;
		out += ch;
		byteCount += chBytes;
	}
	return out;
}
var MAX_PROBLEMS = 6;
var MIN_VALID_TIMESTAMP_MS = Date.UTC(2e3, 0, 1);
var MAX_DURATION_SECONDS = 864e3;
var COLUMN_ALIASES = {
	number: [
		"number",
		"phone",
		"phonenumber",
		"mobile",
		"msisdn",
		"to",
		"address",
		"callee"
	],
	name: [
		"name",
		"contact",
		"contactname",
		"caller",
		"callername",
		"displayname"
	],
	direction: [
		"direction",
		"type",
		"calltype",
		"inout"
	],
	sim: [
		"sim",
		"slot",
		"simslot",
		"subscription"
	],
	timestamp: [
		"timestamp",
		"date",
		"datetime",
		"time",
		"calledat",
		"createdat"
	],
	duration: [
		"duration",
		"durationseconds",
		"seconds",
		"length"
	],
	note: [
		"note",
		"notes",
		"comment",
		"comments"
	],
	tag: [
		"tag",
		"tags",
		"label",
		"category"
	]
};
var normaliseHeader = (value) => value.trim().toLowerCase().replace(/[^a-z0-9]/g, "");
function detectTextDelimiter(source) {
	const firstLine = source.split(/\r?\n/, 1)[0] ?? "";
	const candidates = [
		",",
		"	",
		";",
		"|"
	];
	let bestDelim = ",";
	let bestCount = 0;
	candidates.forEach((delim) => {
		let inQuotes = false;
		let count = 0;
		for (let i = 0; i < firstLine.length; i += 1) {
			const ch = firstLine[i];
			if (ch === "\"") inQuotes = !inQuotes;
			else if (!inQuotes && ch === delim) count += 1;
		}
		if (count > bestCount) {
			bestCount = count;
			bestDelim = delim;
		}
	});
	return bestDelim;
}
function parseDelimitedText(source, delimiter) {
	const rows = [];
	let row = [];
	let cell = "";
	let inQuotes = false;
	for (let i = 0; i < source.length; i += 1) {
		const ch = source[i];
		if (inQuotes) {
			if (ch === "\"") {
				if (source[i + 1] === "\"") {
					cell += "\"";
					i += 1;
				} else inQuotes = false;
			} else cell += ch;
			continue;
		}
		if (ch === "\"") inQuotes = true;
		else if (ch === delimiter) {
			row.push(cell);
			cell = "";
		} else if (ch === "\n" || ch === "\r") {
			if (ch === "\r" && source[i + 1] === "\n") i += 1;
			row.push(cell);
			if (row.some((v) => v.trim() !== "")) rows.push(row);
			row = [];
			cell = "";
		} else cell += ch;
	}
	row.push(cell);
	if (row.some((v) => v.trim() !== "")) rows.push(row);
	return rows;
}
function mapColumns(header) {
	const columns = {};
	header.forEach((raw, index) => {
		const key = normaliseHeader(raw);
		Object.keys(COLUMN_ALIASES).forEach((column) => {
			if (columns[column] === void 0 && COLUMN_ALIASES[column].includes(key)) columns[column] = index;
		});
	});
	return columns;
}
function normaliseNumber(value) {
	const trimmed = value.trim();
	if (!/^\d+(?:\.\d+)?[eE][+-]?\d+$/.test(trimmed)) return trimmed;
	const expanded = Number(trimmed);
	return Number.isFinite(expanded) ? expanded.toFixed(0) : trimmed;
}
function validatePhoneNumber(raw) {
	const cleaned = normaliseNumber(raw).trim();
	if (!cleaned) return {
		valid: false,
		value: "",
		reason: "missing phone number"
	};
	if (cleaned.includes("*")) return {
		valid: false,
		value: "",
		reason: "masked phone number cannot be imported"
	};
	if (cleaned.length > 40) return {
		valid: false,
		value: "",
		reason: `phone number too long (${cleaned.length} chars)`
	};
	const compact = cleaned.replace(/[\s()-]/g, "");
	if (!/^\+?\d+$/.test(compact)) return {
		valid: false,
		value: "",
		reason: `invalid characters in number "${cleaned}"`
	};
	const digits = compact.startsWith("+") ? compact.slice(1) : compact;
	if (digits.length < 3 || digits.length > 16) return {
		valid: false,
		value: "",
		reason: `invalid phone length (${digits.length} digits in "${cleaned}")`
	};
	return {
		valid: true,
		value: cleaned
	};
}
function parseDirection(value) {
	const key = value.trim().toLowerCase();
	if (key === "rejected" || key === "declined") return "rejected";
	if (key === "blocked") return "blocked";
	if (key === "voicemail" || key === "voice_mail") return "voicemail";
	if (key === "missed" || key === "miss") return "missed";
	if (key === "outgoing" || key === "out" || key === "placed" || key === "dialed") return "outgoing";
	if (key === "incoming" || key === "in" || key === "received") return "incoming";
	return null;
}
function parseSimStrict(value) {
	const trimmed = value.trim();
	if (!trimmed) return {
		valid: true,
		value: null
	};
	const lower = trimmed.toLowerCase();
	if (lower === "null" || lower === "-" || lower === "none" || lower === "unknown" || lower === "—") return {
		valid: true,
		value: null
	};
	const compact = lower.replace(/\s+/g, "");
	if (compact === "1" || compact === "sim1" || compact === "slot1" || /^sim\s*1(?:\b|\s*\()/.test(lower) || /^sim1\(/.test(compact) || /^slot\s*1\b/.test(lower)) return {
		valid: true,
		value: "SIM 1"
	};
	if (compact === "2" || compact === "sim2" || compact === "slot2" || /^sim\s*2(?:\b|\s*\()/.test(lower) || /^sim2\(/.test(compact) || /^slot\s*2\b/.test(lower)) return {
		valid: true,
		value: "SIM 2"
	};
	return {
		valid: false,
		value: null
	};
}
function parseTimestampStrict(value) {
	const trimmed = value.trim();
	if (!trimmed) return null;
	let ms;
	if (/^\d+(?:\.\d+)?$/.test(trimmed)) {
		const numeric = Number(trimmed);
		if (!Number.isFinite(numeric) || numeric <= 0 || numeric > 0x5af3107a4000) return null;
		ms = Math.round(numeric < 0xe8d4a51000 ? numeric * 1e3 : numeric);
	} else {
		const parsed = Date.parse(trimmed);
		if (Number.isNaN(parsed)) return null;
		ms = Math.round(parsed);
	}
	const maxAllowed = Date.now() + 31536e6;
	if (ms < MIN_VALID_TIMESTAMP_MS || ms > maxAllowed) return null;
	return ms;
}
function parseDurationStrict(value) {
	const trimmed = value.trim();
	if (!trimmed) return 0;
	if (trimmed.includes(":")) {
		const rawParts = trimmed.split(":");
		if (rawParts.length < 2 || rawParts.length > 3) return null;
		const parts = rawParts.map((part) => Number(part.trim()));
		if (parts.some((part) => !Number.isFinite(part) || !Number.isInteger(part) || part < 0)) return null;
		for (let i = 1; i < parts.length; i += 1) if (parts[i] >= 60) return null;
		const total = parts.reduce((acc, part) => acc * 60 + part, 0);
		return total >= 0 && total <= MAX_DURATION_SECONDS ? total : null;
	}
	if (!/^-?\d+(?:\.\d+)?$/.test(trimmed)) return null;
	const seconds = Number(trimmed);
	if (!Number.isFinite(seconds) || seconds < 0) return null;
	const rounded = Math.round(seconds);
	return rounded <= MAX_DURATION_SECONDS ? rounded : null;
}
function fnv1a(input, seed) {
	let hash = seed >>> 0;
	for (let index = 0; index < input.length; index += 1) {
		hash ^= input.charCodeAt(index);
		hash = Math.imul(hash, 16777619) >>> 0;
	}
	return hash >>> 0;
}
function buildCallDedupKey(call) {
	return `${normaliseEthPhone(call.number).toLowerCase() || call.number.trim().toLowerCase()}|${Math.round(Number(call.timestamp) || 0)}|${Math.max(0, Math.round(Number(call.duration) || 0))}`;
}
function makeCallId(call) {
	const raw = buildCallDedupKey(call);
	return `c${fnv1a(raw, 2166136261).toString(16)}${fnv1a(raw, 2654435769).toString(16)}`;
}
/**
* Merges incoming call fields onto an existing call without overwriting
* existing local `tag`, `note`, `name`, or `sim` unless the local field is empty.
*/
function mergeCallWithoutOverwrite(existing, incoming) {
	const nextTag = existing.tag?.trim() ? existing.tag : incoming.tag?.trim() || null;
	const nextNote = existing.note?.trim() ? existing.note : incoming.note?.trim() || null;
	const nextName = existing.name?.trim() ? existing.name : incoming.name?.trim() || null;
	const nextSim = existing.sim ?? incoming.sim ?? null;
	if (!(nextTag !== existing.tag || nextNote !== existing.note || nextName !== existing.name || nextSim !== existing.sim)) return {
		merged: existing,
		changed: false
	};
	return {
		merged: {
			...existing,
			tag: nextTag,
			note: nextNote,
			name: nextName,
			sim: nextSim
		},
		changed: true
	};
}
function tableFromCallArray(list) {
	const objects = list.filter((entry) => typeof entry === "object" && entry !== null && !Array.isArray(entry));
	if (objects.length === 0) return {
		header: [
			"number",
			"timestamp",
			"direction",
			"duration"
		],
		rows: []
	};
	const IGNORED_KEYS = /* @__PURE__ */ new Set([
		"id",
		"owner",
		"owneruid",
		"uid",
		"syncedat"
	]);
	const header = [];
	objects.forEach((entry) => {
		Object.keys(entry).forEach((key) => {
			if (IGNORED_KEYS.has(key.toLowerCase())) return;
			if (!header.includes(key)) header.push(key);
		});
	});
	if (header.length === 0) return null;
	return {
		header,
		rows: objects.map((entry) => header.map((key) => {
			const value = entry[key];
			return value === void 0 || value === null ? "" : String(value);
		}))
	};
}
function evaluateTable(table) {
	const columns = mapColumns(table.header);
	if (columns.number === void 0) return {
		calls: [],
		invalid: table.rows.length,
		problems: ["No phone number column found — expected \"number\", \"phone\" or similar."]
	};
	if (columns.direction === void 0) return {
		calls: [],
		invalid: table.rows.length,
		problems: ["No direction/type column found — expected \"direction\" or \"type\"."]
	};
	if (columns.timestamp === void 0) return {
		calls: [],
		invalid: table.rows.length,
		problems: ["No timestamp/date column found — expected \"timestamp\" or \"date\"."]
	};
	const calls = [];
	const problems = [];
	let invalid = 0;
	const read = (row, column) => {
		const index = columns[column];
		return index === void 0 ? "" : (row[index] ?? "").trim();
	};
	table.rows.forEach((row, rowIndex) => {
		const lineNum = rowIndex + 2;
		const phoneCheck = validatePhoneNumber(read(row, "number"));
		if (!phoneCheck.valid) {
			invalid += 1;
			if (problems.length < MAX_PROBLEMS) problems.push(`Row ${lineNum}: ${phoneCheck.reason}.`);
			return;
		}
		const timestamp = parseTimestampStrict(read(row, "timestamp"));
		if (timestamp === null) {
			invalid += 1;
			if (problems.length < MAX_PROBLEMS) problems.push(`Row ${lineNum}: invalid timestamp "${read(row, "timestamp")}".`);
			return;
		}
		const duration = parseDurationStrict(read(row, "duration"));
		if (duration === null) {
			invalid += 1;
			if (problems.length < MAX_PROBLEMS) problems.push(`Row ${lineNum}: invalid duration "${read(row, "duration")}".`);
			return;
		}
		const directionValue = read(row, "direction");
		const direction = parseDirection(directionValue);
		if (!direction) {
			invalid += 1;
			if (problems.length < MAX_PROBLEMS) problems.push(`Row ${lineNum}: invalid direction "${directionValue || "empty"}" (expected incoming, outgoing, or missed).`);
			return;
		}
		const simCheck = parseSimStrict(read(row, "sim"));
		if (!simCheck.valid) {
			invalid += 1;
			if (problems.length < MAX_PROBLEMS) problems.push(`Row ${lineNum}: invalid SIM "${read(row, "sim")}" (expected SIM 1, SIM 2, or blank).`);
			return;
		}
		const name = read(row, "name") || null;
		const note = read(row, "note") || null;
		const tag = read(row, "tag") || null;
		calls.push({
			id: makeCallId({
				number: phoneCheck.value,
				timestamp,
				direction,
				duration
			}),
			number: phoneCheck.value,
			name,
			direction,
			sim: simCheck.value,
			timestamp,
			duration,
			note,
			tag
		});
	});
	if (problems.length > 0 && invalid > problems.length) problems.push(`...and ${invalid - problems.length} more invalid row${invalid - problems.length === 1 ? "" : "s"}.`);
	return {
		calls,
		invalid,
		problems
	};
}
function sanitiseImportedContacts(raw) {
	const entries = Array.isArray(raw) ? raw : raw && typeof raw === "object" ? Object.values(raw) : [];
	const out = [];
	entries.forEach((item) => {
		if (!item || typeof item !== "object" || Array.isArray(item)) return;
		const obj = item;
		const phoneCheck = validatePhoneNumber(typeof obj.number === "string" ? obj.number.trim() : "");
		if (!phoneCheck.valid) return;
		const key = getContactKey(phoneCheck.value);
		const name = typeof obj.name === "string" && obj.name.trim() ? obj.name.trim().slice(0, 120) : phoneCheck.value;
		const tag = typeof obj.tag === "string" ? obj.tag.trim().slice(0, 48) : "";
		const notes = typeof obj.notes === "string" ? obj.notes.trim().slice(0, 1e3) : "";
		let birthday = null;
		if (obj.birthday && typeof obj.birthday === "object") {
			const b = obj.birthday;
			const month = Number(b.month);
			const day = Number(b.day);
			const year = typeof b.year === "number" && Number.isFinite(b.year) ? Math.round(b.year) : void 0;
			if (Number.isInteger(month) && month >= 1 && month <= 13 && Number.isInteger(day) && day >= 1 && day <= 31) birthday = {
				month,
				day,
				calendar: b.calendar === "ethiopian" ? "ethiopian" : "gregorian",
				...year !== void 0 ? { year } : {}
			};
		}
		const events = [];
		if (Array.isArray(obj.events)) obj.events.slice(0, 25).forEach((evtRaw, idx) => {
			if (!evtRaw || typeof evtRaw !== "object") return;
			const e = evtRaw;
			const month = Number(e.month);
			const day = Number(e.day);
			if (!Number.isInteger(month) || month < 1 || month > 13 || !Number.isInteger(day) || day < 1 || day > 31) return;
			const year = typeof e.year === "number" && Number.isFinite(e.year) ? Math.round(e.year) : void 0;
			events.push({
				id: typeof e.id === "string" && e.id.trim() ? e.id.trim().slice(0, 80) : `evt-${idx}-${Date.now()}`,
				title: typeof e.title === "string" && e.title.trim() ? e.title.trim().slice(0, 100) : "Event",
				month,
				day,
				calendar: e.calendar === "ethiopian" ? "ethiopian" : "gregorian",
				...year !== void 0 ? { year } : {}
			});
		});
		const telegramUsername = typeof obj.telegramUsername === "string" ? sanitizeSocialUsername(obj.telegramUsername) : "";
		const instagramUsername = typeof obj.instagramUsername === "string" ? sanitizeSocialUsername(obj.instagramUsername) : "";
		out.push({
			key,
			number: phoneCheck.value,
			name,
			tag,
			birthday,
			events,
			notes,
			...telegramUsername ? { telegramUsername } : {},
			...instagramUsername ? { instagramUsername } : {},
			...obj.isPrimary === true ? { isPrimary: true } : {},
			updatedAt: typeof obj.updatedAt === "number" && Number.isFinite(obj.updatedAt) && obj.updatedAt > 0 ? Math.round(obj.updatedAt) : Date.now()
		});
	});
	return out;
}
function sanitiseImportedScheduledCalls(raw) {
	if (!Array.isArray(raw)) return [];
	const out = [];
	raw.forEach((item, index) => {
		if (!item || typeof item !== "object" || Array.isArray(item)) return;
		const obj = item;
		const phoneCheck = validatePhoneNumber(typeof obj.number === "string" ? obj.number.trim() : "");
		if (!phoneCheck.valid) return;
		const scheduledFor = Number(obj.scheduledFor);
		if (!Number.isFinite(scheduledFor) || scheduledFor < MIN_VALID_TIMESTAMP_MS) return;
		const statusRaw = typeof obj.status === "string" ? obj.status : "pending";
		const status = statusRaw === "completed" || statusRaw === "dismissed" ? statusRaw : "pending";
		out.push({
			id: `sched-${Math.round(scheduledFor)}-${index}-${fnv1a(phoneCheck.value, 2166136261).toString(16)}`,
			number: phoneCheck.value,
			name: typeof obj.name === "string" && obj.name.trim() ? obj.name.trim().slice(0, 120) : null,
			scheduledFor: Math.round(scheduledFor),
			note: typeof obj.note === "string" && obj.note.trim() ? obj.note.trim().slice(0, 500) : null,
			sourceCallId: typeof obj.sourceCallId === "string" && obj.sourceCallId.trim() ? obj.sourceCallId.trim().slice(0, 128) : null,
			status,
			notifiedAt: typeof obj.notifiedAt === "number" && Number.isFinite(obj.notifiedAt) && obj.notifiedAt > 0 ? Math.round(obj.notifiedAt) : null,
			createdAt: typeof obj.createdAt === "number" && Number.isFinite(obj.createdAt) && obj.createdAt > 0 ? Math.round(obj.createdAt) : Date.now()
		});
	});
	return out;
}
function sanitiseImportedSettings(raw) {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
	const obj = raw;
	const snapshot = {};
	let hasAny = false;
	if (obj.tariffs && typeof obj.tariffs === "object") {
		const t = obj.tariffs;
		const sim1 = Number(t.sim1RatePerMin);
		const sim2 = Number(t.sim2RatePerMin);
		const budget = Number(t.monthlyBudgetEtb);
		if (Number.isFinite(sim1) || Number.isFinite(sim2) || Number.isFinite(budget)) {
			snapshot.tariffs = {
				sim1RatePerMin: Math.max(0, Math.min(1e3, Number.isFinite(sim1) ? sim1 : .5)),
				sim2RatePerMin: Math.max(0, Math.min(1e3, Number.isFinite(sim2) ? sim2 : .55)),
				billingMode: t.billingMode === "per-minute" ? "per-minute" : "per-second",
				monthlyBudgetEtb: Math.max(0, Math.min(1e6, Number.isFinite(budget) ? budget : 500))
			};
			hasAny = true;
		}
	}
	if (obj.simLabels && typeof obj.simLabels === "object") {
		const s = obj.simLabels;
		snapshot.simLabels = {
			sim1Label: typeof s.sim1Label === "string" && s.sim1Label.trim() ? s.sim1Label.trim().slice(0, 40) : "ETC",
			sim2Label: typeof s.sim2Label === "string" && s.sim2Label.trim() ? s.sim2Label.trim().slice(0, 40) : "SFC"
		};
		hasAny = true;
	}
	if (obj.calendarPrefs && typeof obj.calendarPrefs === "object") {
		const c = obj.calendarPrefs;
		snapshot.calendarPrefs = {
			defaultLang: c.defaultLang === "amharic" ? "amharic" : "english",
			defaultGeezNumerals: Boolean(c.defaultGeezNumerals),
			dateDisplay: c.dateDisplay === "both" ? "both" : "ec-first"
		};
		hasAny = true;
	}
	if (obj.reminderPrefs && typeof obj.reminderPrefs === "object") {
		const r = obj.reminderPrefs;
		const callbackDelay = Number(r.callbackDelayMinutes);
		const eventLead = Number(r.eventLeadDays);
		const quietDays = Number(r.quietContactDays);
		const quietStart = Number(r.quietStartHour);
		const quietEnd = Number(r.quietEndHour);
		const rawMissedDelay = Number(r.missedCallReminderDelayMinutes);
		const missedCallReminderDelayMinutes = rawMissedDelay === 5 ? 5 : rawMissedDelay === 10 ? 10 : 7;
		const rawGoal = Number(r.weeklyReconnectGoal);
		snapshot.reminderPrefs = {
			callbackDelayMinutes: Math.max(5, Math.min(1440, Number.isFinite(callbackDelay) ? Math.round(callbackDelay) : 15)),
			missedCallReminderEnabled: typeof r.missedCallReminderEnabled === "boolean" ? r.missedCallReminderEnabled : true,
			missedCallReminderDelayMinutes,
			onlySavedContactsReminder: Boolean(r.onlySavedContactsReminder),
			weeklyReconnectGoal: Number.isFinite(rawGoal) ? Math.max(1, Math.min(14, Math.round(rawGoal))) : 3,
			eventLeadDays: Math.max(0, Math.min(60, Number.isFinite(eventLead) ? Math.round(eventLead) : 7)),
			quietContactDays: Math.max(3, Math.min(180, Number.isFinite(quietDays) ? Math.round(quietDays) : 30)),
			quietHoursEnabled: Boolean(r.quietHoursEnabled),
			quietStartHour: Math.max(0, Math.min(23, Number.isFinite(quietStart) ? Math.round(quietStart) : 22)),
			quietEndHour: Math.max(0, Math.min(23, Number.isFinite(quietEnd) ? Math.round(quietEnd) : 7))
		};
		hasAny = true;
	}
	if (obj.alertTypePrefs && typeof obj.alertTypePrefs === "object") {
		const a = obj.alertTypePrefs;
		const rawGap = Number(a.longGapDays);
		const rawMorningHour = Number(a.morningSummaryHour);
		snapshot.alertTypePrefs = {
			missedCalls: typeof a.missedCalls === "boolean" ? a.missedCalls : true,
			scheduledCalls: typeof a.scheduledCalls === "boolean" ? a.scheduledCalls : true,
			birthdays: typeof a.birthdays === "boolean" ? a.birthdays : true,
			holidays: typeof a.holidays === "boolean" ? a.holidays : true,
			quietContacts: typeof a.quietContacts === "boolean" ? a.quietContacts : false,
			longGapCalls: typeof a.longGapCalls === "boolean" ? a.longGapCalls : true,
			longGapDays: Number.isFinite(rawGap) ? Math.max(7, Math.min(180, Math.round(rawGap))) : 30,
			morningSummary: typeof a.morningSummary === "boolean" ? a.morningSummary : true,
			morningSummaryHour: Number.isFinite(rawMorningHour) ? Math.max(5, Math.min(12, Math.round(rawMorningHour))) : 8
		};
		hasAny = true;
	}
	if (obj.voiceBundles && typeof obj.voiceBundles === "object") {
		const vb = obj.voiceBundles;
		const parseSlot = (slotRaw) => {
			const s = slotRaw && typeof slotRaw === "object" ? slotRaw : {};
			return {
				enabled: Boolean(s.enabled),
				name: typeof s.name === "string" ? s.name.trim().slice(0, 60) : "",
				totalMinutes: Math.max(0, Math.min(1e5, Number(s.totalMinutes) || 0)),
				priceEtb: Math.max(0, Math.min(1e6, Number(s.priceEtb) || 0)),
				startedAt: Math.max(0, Math.round(Number(s.startedAt) || 0)),
				expiresAt: Math.max(0, Math.round(Number(s.expiresAt) || 0))
			};
		};
		snapshot.voiceBundles = {
			sim1: parseSlot(vb.sim1),
			sim2: parseSlot(vb.sim2)
		};
		hasAny = true;
	}
	if (typeof obj.notificationsEnabled === "boolean") {
		snapshot.notificationsEnabled = obj.notificationsEnabled;
		hasAny = true;
	}
	if (obj.themePreference === "system" || obj.themePreference === "light" || obj.themePreference === "dark-gray") {
		snapshot.themePreference = obj.themePreference;
		hasAny = true;
	} else if (obj.theme === "light" || obj.theme === "dark-gray") {
		snapshot.themePreference = obj.theme;
		hasAny = true;
	}
	if (obj.fontSizeScale === "default" || obj.fontSizeScale === "large" || obj.fontSizeScale === "xlarge") {
		snapshot.fontSizeScale = obj.fontSizeScale;
		hasAny = true;
	}
	if (obj.fontFamily === "jakarta" || obj.fontFamily === "outfit" || obj.fontFamily === "manrope" || obj.fontFamily === "space" || obj.fontFamily === "dm") {
		snapshot.fontFamily = obj.fontFamily;
		hasAny = true;
	}
	if (typeof obj.profileName === "string" && obj.profileName.trim()) {
		snapshot.profileName = obj.profileName.trim().slice(0, 120);
		hasAny = true;
	}
	if (Array.isArray(obj.expandedSettingsSections)) {
		const allowed = /* @__PURE__ */ new Set([
			"appearance",
			"security",
			"sim_tariffs",
			"reminders",
			"calendar",
			"backup",
			"about"
		]);
		snapshot.expandedSettingsSections = Array.from(new Set(obj.expandedSettingsSections.filter((v) => typeof v === "string" && allowed.has(v))));
		hasAny = true;
	}
	return hasAny ? snapshot : null;
}
function sanitiseImportedStreaks(raw) {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
	const obj = raw;
	const current = Math.max(0, Math.round(Number(obj.currentStreak) || 0));
	const longest = Math.max(current, Math.round(Number(obj.longestStreak) || 0));
	const lastActiveDate = typeof obj.lastActiveDate === "string" && obj.lastActiveDate.trim() ? obj.lastActiveDate.trim().slice(0, 32) : null;
	const totalActiveDays = typeof obj.totalActiveDays === "number" && Number.isFinite(obj.totalActiveDays) ? Math.max(0, Math.round(obj.totalActiveDays)) : void 0;
	return {
		currentStreak: current,
		longestStreak: longest,
		lastActiveDate,
		...totalActiveDays !== void 0 ? { totalActiveDays } : {}
	};
}
function sanitiseImportedBadges(raw) {
	if (!Array.isArray(raw)) return [];
	const out = [];
	raw.forEach((item) => {
		if (typeof item === "string" && item.trim()) {
			out.push({
				id: item.trim().slice(0, 64),
				unlockedAt: Date.now()
			});
			return;
		}
		if (!item || typeof item !== "object" || Array.isArray(item)) return;
		const obj = item;
		const id = typeof obj.id === "string" ? obj.id.trim().slice(0, 64) : "";
		if (!id) return;
		out.push({
			id,
			...typeof obj.title === "string" && obj.title.trim() ? { title: obj.title.trim().slice(0, 80) } : {},
			...typeof obj.description === "string" && obj.description.trim() ? { description: obj.description.trim().slice(0, 200) } : {},
			unlockedAt: typeof obj.unlockedAt === "number" && Number.isFinite(obj.unlockedAt) && obj.unlockedAt > 0 ? Math.round(obj.unlockedAt) : Date.now()
		});
	});
	return out;
}
function sanitiseImportedPointsHistory(raw) {
	if (!Array.isArray(raw)) return [];
	const validReasons = /* @__PURE__ */ new Set([
		"daily_open",
		"quick_callback",
		"call_tag_or_note",
		"streak_bonus",
		"contact_milestone",
		"wish_opened",
		"reconnect_contact"
	]);
	const byId = /* @__PURE__ */ new Map();
	raw.forEach((item, index) => {
		if (!item || typeof item !== "object" || Array.isArray(item)) return;
		const obj = item;
		const id = typeof obj.id === "string" && obj.id.trim() ? obj.id.trim().slice(0, 128) : `imported-pts-${index}`;
		const rawReason = typeof obj.reason === "string" ? obj.reason.trim() : "";
		const reason = validReasons.has(rawReason) ? rawReason : "daily_open";
		const points = Math.max(0, Math.min(1e3, Math.round(Number(obj.points) || 0)));
		if (points <= 0) return;
		const timestamp = typeof obj.timestamp === "number" && Number.isFinite(obj.timestamp) && obj.timestamp > 0 ? Math.round(obj.timestamp) : Date.now();
		const eatDate = typeof obj.eatDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(obj.eatDate.trim()) ? obj.eatDate.trim() : toEatDateString(timestamp);
		const label = typeof obj.label === "string" && obj.label.trim() ? obj.label.trim().slice(0, 120) : "Points activity";
		const meta = typeof obj.meta === "string" && obj.meta.trim() ? obj.meta.trim().slice(0, 128) : void 0;
		if (!byId.has(id)) byId.set(id, {
			id,
			reason,
			points,
			label,
			timestamp,
			eatDate,
			...meta !== void 0 ? { meta } : {}
		});
	});
	return Array.from(byId.values()).sort((a, b) => b.timestamp - a.timestamp);
}
function sanitiseImportedContactMilestones(raw) {
	if (!Array.isArray(raw)) return [];
	const byId = /* @__PURE__ */ new Map();
	raw.forEach((item) => {
		if (!item || typeof item !== "object" || Array.isArray(item)) return;
		const obj = item;
		const rawContactKey = typeof obj.contactKey === "string" ? obj.contactKey.trim() : "";
		if (!rawContactKey || rawContactKey.includes("*")) return;
		const contactKey = getContactKey(rawContactKey) || rawContactKey.slice(0, 64);
		const days = Math.round(Number(obj.days) || 0);
		if (!Number.isFinite(days) || days < 1 || days > 3650) return;
		const streakStartDate = typeof obj.streakStartDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(obj.streakStartDate.trim()) ? obj.streakStartDate.trim() : "";
		const reachedDate = typeof obj.reachedDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(obj.reachedDate.trim()) ? obj.reachedDate.trim() : streakStartDate || toEatDateString();
		const startKey = streakStartDate || reachedDate;
		const id = typeof obj.id === "string" && obj.id.trim() && !obj.id.includes("*") ? obj.id.trim().slice(0, 128) : `${contactKey}:${days}:${startKey}`;
		const badgeId = typeof obj.badgeId === "string" && obj.badgeId.trim() ? obj.badgeId.trim().slice(0, 64) : `contact_${days}d`;
		const badgeTitle = typeof obj.badgeTitle === "string" && obj.badgeTitle.trim() ? obj.badgeTitle.trim().slice(0, 80) : `${days}-Day Milestone`;
		const points = Math.max(0, Math.min(1e4, Math.round(Number(obj.points) || 0)));
		const awardedAt = typeof obj.awardedAt === "number" && Number.isFinite(obj.awardedAt) && obj.awardedAt > 0 ? Math.round(obj.awardedAt) : Date.now();
		const celebratedAt = typeof obj.celebratedAt === "number" && Number.isFinite(obj.celebratedAt) && obj.celebratedAt > 0 ? Math.round(obj.celebratedAt) : null;
		if (!byId.has(id)) byId.set(id, {
			id,
			contactKey,
			days,
			streakStartDate: startKey,
			reachedDate,
			badgeId,
			badgeTitle,
			points,
			awardedAt,
			celebratedAt
		});
	});
	return Array.from(byId.values()).sort((a, b) => b.awardedAt - a.awardedAt || b.days - a.days);
}
function sanitiseStringArray(raw, maxItems = 500) {
	if (!Array.isArray(raw)) return [];
	return Array.from(new Set(raw.filter((v) => typeof v === "string" && v.trim().length > 0).map((v) => v.trim().slice(0, 128)))).slice(0, maxItems);
}
function sanitiseWishTemplates(raw) {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
	const out = {};
	Object.entries(raw).forEach(([key, val]) => {
		if (typeof val !== "string") return;
		const cleanKey = key.trim().slice(0, 120);
		const cleanVal = val.trim().slice(0, 1e3);
		if (cleanKey && cleanVal) out[cleanKey] = cleanVal;
	});
	return out;
}
function sanitiseSentWishes(raw) {
	if (!Array.isArray(raw)) return [];
	const validChannels = /* @__PURE__ */ new Set([
		"sms",
		"whatsapp",
		"telegram",
		"instagram",
		"copy"
	]);
	const byId = /* @__PURE__ */ new Map();
	raw.forEach((item, index) => {
		if (!item || typeof item !== "object" || Array.isArray(item)) return;
		const obj = item;
		const contactKey = typeof obj.contactKey === "string" ? obj.contactKey.trim().slice(0, 64) : "";
		const occasionKey = typeof obj.occasionKey === "string" ? obj.occasionKey.trim().slice(0, 120) : "";
		const year = Math.round(Number(obj.year) || 0);
		if (!contactKey || !occasionKey || year < 1900 || year > 2500) return;
		const rawChannel = typeof obj.channel === "string" ? obj.channel : "copy";
		const channel = validChannels.has(rawChannel) ? rawChannel : "copy";
		const timestamp = typeof obj.timestamp === "number" && Number.isFinite(obj.timestamp) && obj.timestamp > 0 ? Math.round(obj.timestamp) : Date.now();
		const id = typeof obj.id === "string" && obj.id.trim() ? obj.id.trim().slice(0, 160) : `${contactKey}|${occasionKey}|${year}|${index}`;
		if (!byId.has(id)) byId.set(id, {
			id,
			contactKey,
			occasionKey,
			year,
			channel,
			timestamp
		});
	});
	return Array.from(byId.values()).sort((a, b) => b.timestamp - a.timestamp);
}
function sanitiseSnoozedQuietUntil(raw) {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
	const out = {};
	Object.entries(raw).forEach(([key, val]) => {
		const until = Number(val);
		const cleanKey = key.trim().slice(0, 64);
		if (cleanKey && Number.isFinite(until) && until > 0) out[cleanKey] = Math.round(until);
	});
	return out;
}
function sanitiseReconnectProgress(raw) {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
	const obj = raw;
	const weekKey = typeof obj.weekKey === "string" ? obj.weekKey.trim().slice(0, 16) : "";
	const contactedKeys = sanitiseStringArray(obj.contactedKeys, 200);
	if (!weekKey && contactedKeys.length === 0) return null;
	return {
		weekKey,
		contactedKeys
	};
}
function parseBackupImport(text, filename = "") {
	const source = text.replace(/^\uFEFF/, "").trim();
	const emptyPkg = (formatLabel, problems) => ({
		formatLabel,
		isBackup: false,
		schemaVersion: null,
		exportedAt: null,
		calls: [],
		invalid: 0,
		problems,
		tags: [],
		contacts: [],
		settings: null,
		streaks: null,
		pointsHistory: [],
		importedScore: null,
		badges: [],
		contactMilestones: [],
		scheduledCalls: [],
		favorites: [],
		dismissedMissedIds: [],
		mutedAlertKeys: [],
		wishTemplates: {},
		sentWishes: [],
		snoozedQuietUntil: {},
		reconnectProgress: null
	});
	if (!source) return emptyPkg("Empty file", ["That file is empty."]);
	const lowerName = filename.toLowerCase();
	if (lowerName.endsWith(".json") || source.startsWith("[") || source.startsWith("{")) {
		let parsed;
		try {
			parsed = JSON.parse(source);
		} catch {
			return emptyPkg("JSON", ["Could not read that JSON file."]);
		}
		if (Array.isArray(parsed)) {
			const table = tableFromCallArray(parsed);
			if (!table) return emptyPkg("JSON (Legacy Array)", ["No valid call objects found in JSON array."]);
			const res = evaluateTable(table);
			return {
				...emptyPkg("JSON (Legacy Array)", res.problems),
				schemaVersion: 0,
				calls: res.calls,
				invalid: res.invalid
			};
		}
		if (!parsed || typeof parsed !== "object") return emptyPkg("JSON", ["Unsupported JSON root structure."]);
		const obj = parsed;
		const rawVersion = typeof obj.schemaVersion === "number" && Number.isFinite(obj.schemaVersion) ? Math.round(obj.schemaVersion) : Array.isArray(obj.calls) ? 1 : null;
		const hasBackupSections = obj.schemaVersion !== void 0 || obj.contacts !== void 0 || obj.tags !== void 0 || obj.settings !== void 0 || obj.streaks !== void 0 || obj.badges !== void 0 || obj.contactMilestones !== void 0 || obj.pointsHistory !== void 0 || obj.score !== void 0 || obj.scheduledCalls !== void 0 || obj.wishTemplates !== void 0 || obj.sentWishes !== void 0 || obj.snoozedQuietUntil !== void 0 || obj.reconnectProgress !== void 0;
		let callsResult = {
			calls: [],
			invalid: 0,
			problems: []
		};
		if (Array.isArray(obj.calls)) {
			if (obj.calls.length > 0) {
				const table = tableFromCallArray(obj.calls);
				if (!table) callsResult = {
					calls: [],
					invalid: obj.calls.length,
					problems: ["Could not read the calls array inside this JSON file."]
				};
				else callsResult = evaluateTable(table);
			}
		} else if (!hasBackupSections) return emptyPkg("JSON", ["JSON file does not contain a \"calls\" array or backup sections."]);
		const tags = sanitiseStringArray(obj.tags, 200);
		const contacts = sanitiseImportedContacts(obj.contacts);
		const settings = sanitiseImportedSettings(obj.settings);
		const streaks = sanitiseImportedStreaks(obj.streaks);
		const pointsHistory = sanitiseImportedPointsHistory(obj.pointsHistory);
		const importedScore = typeof obj.score === "number" && Number.isFinite(obj.score) ? Math.max(0, Math.round(obj.score)) : null;
		const badges = sanitiseImportedBadges(obj.badges);
		const contactMilestones = sanitiseImportedContactMilestones(obj.contactMilestones);
		const scheduledCalls = sanitiseImportedScheduledCalls(obj.scheduledCalls);
		const favorites = sanitiseStringArray(obj.favorites, 200);
		const dismissedMissedIds = sanitiseStringArray(obj.dismissedMissedIds, 500);
		const mutedAlertKeys = sanitiseStringArray(obj.mutedAlertKeys, 200);
		const wishTemplates = sanitiseWishTemplates(obj.wishTemplates);
		const sentWishes = sanitiseSentWishes(obj.sentWishes);
		const snoozedQuietUntil = sanitiseSnoozedQuietUntil(obj.snoozedQuietUntil);
		const reconnectProgress = sanitiseReconnectProgress(obj.reconnectProgress);
		return {
			formatLabel: rawVersion !== null && rawVersion >= 2 ? `Versioned Backup (v${rawVersion})` : hasBackupSections ? `Backup (v${rawVersion ?? 1})` : "JSON Export",
			isBackup: hasBackupSections,
			schemaVersion: rawVersion,
			exportedAt: typeof obj.exportedAt === "string" ? obj.exportedAt : null,
			calls: callsResult.calls,
			invalid: callsResult.invalid,
			problems: callsResult.problems,
			tags,
			contacts,
			settings,
			streaks,
			pointsHistory,
			importedScore,
			badges,
			contactMilestones,
			scheduledCalls,
			favorites,
			dismissedMissedIds,
			mutedAlertKeys,
			wishTemplates,
			sentWishes,
			snoozedQuietUntil,
			reconnectProgress
		};
	}
	const delimiter = detectTextDelimiter(source);
	const rows = parseDelimitedText(source, delimiter);
	const extLabel = lowerName.endsWith(".txt") ? delimiter === "	" ? "TXT (Tab-separated)" : "TXT" : "CSV";
	if (rows.length < 2) return emptyPkg(extLabel, [`That ${extLabel} file has no data rows below its header.`]);
	const res = evaluateTable({
		header: rows[0],
		rows: rows.slice(1)
	});
	return {
		...emptyPkg(extLabel, res.problems),
		calls: res.calls,
		invalid: res.invalid
	};
}
function buildImportPreview(filename, pkg, current) {
	const existingById = /* @__PURE__ */ new Map();
	const existingByDedupKey = /* @__PURE__ */ new Map();
	current.calls.forEach((c) => {
		existingById.set(c.id, c);
		existingByDedupKey.set(buildCallDedupKey(c), c);
	});
	const seenInFile = /* @__PURE__ */ new Map();
	let newCallsCount = 0;
	let duplicateCallsCount = 0;
	let mergeUpdatesCount = 0;
	pkg.calls.forEach((rec) => {
		const dKey = buildCallDedupKey(rec);
		const localMatch = existingById.get(rec.id) ?? existingByDedupKey.get(dKey);
		if (localMatch) {
			duplicateCallsCount += 1;
			if (mergeCallWithoutOverwrite(localMatch, rec).changed) mergeUpdatesCount += 1;
			return;
		}
		if (seenInFile.has(dKey)) {
			duplicateCallsCount += 1;
			return;
		}
		seenInFile.set(dKey, rec);
		newCallsCount += 1;
	});
	const currentTagSet = new Set(current.availableTags.map((t) => t.trim().toLowerCase()));
	const newTagsCount = pkg.tags.filter((t) => !currentTagSet.has(t.trim().toLowerCase())).length;
	let newContactsCount = 0;
	let updatedContactsCount = 0;
	pkg.contacts.forEach((c) => {
		if (current.contacts[c.key]) updatedContactsCount += 1;
		else newContactsCount += 1;
	});
	const existingSchedKeys = new Set(current.scheduledCalls.map((s) => `${getContactKey(s.number)}|${Math.round(s.scheduledFor)}`));
	const newScheduledCount = pkg.scheduledCalls.filter((s) => !existingSchedKeys.has(`${getContactKey(s.number)}|${Math.round(s.scheduledFor)}`)).length;
	const hasSettings = Boolean(pkg.settings);
	const hasStreaks = Boolean(pkg.streaks);
	const hasBadges = pkg.badges.length > 0;
	const hasContactMilestones = pkg.contactMilestones.length > 0;
	const contactMilestonesCount = pkg.contactMilestones.length;
	const computedHistoryScore = computeScoreFromHistory(pkg.pointsHistory);
	const scorePreviewValue = pkg.pointsHistory.length > 0 ? computedHistoryScore : pkg.importedScore;
	const hasScore = scorePreviewValue !== null && scorePreviewValue > 0;
	const hasRestorableContent = newCallsCount > 0 || mergeUpdatesCount > 0 || newTagsCount > 0 || pkg.contacts.length > 0 || newScheduledCount > 0 || hasSettings || hasStreaks || hasBadges || hasContactMilestones || hasScore;
	return {
		filename,
		formatLabel: pkg.formatLabel,
		isBackup: pkg.isBackup,
		schemaVersion: pkg.schemaVersion,
		newerSchemaWarning: pkg.schemaVersion !== null && pkg.schemaVersion > 4,
		newCallsCount,
		duplicateCallsCount,
		mergeUpdatesCount,
		invalidCount: pkg.invalid,
		problems: pkg.problems,
		totalRowsEvaluated: pkg.calls.length + pkg.invalid,
		newTagsCount,
		contactsCount: pkg.contacts.length,
		newContactsCount,
		updatedContactsCount,
		scheduledCallsCount: pkg.scheduledCalls.length,
		newScheduledCount,
		hasSettings,
		hasStreaks,
		hasBadges,
		hasContactMilestones,
		contactMilestonesCount,
		hasScore,
		scorePreviewValue,
		hasRestorableContent
	};
}
function buildSampleCalls(now = /* @__PURE__ */ new Date()) {
	const base = now.getTime();
	const hour = 36e5;
	return [
		{
			number: "+251941505775",
			name: "Melek",
			direction: "outgoing",
			sim: "SIM 1",
			offsetMs: 1.5 * hour,
			duration: 194,
			note: "Confirmed weekend dinner plan",
			tag: "Family"
		},
		{
			number: "+251911248890",
			name: "Dawit Bekele",
			direction: "incoming",
			sim: "SIM 1",
			offsetMs: 4 * hour,
			duration: 428,
			note: "Reviewed invoice schedule",
			tag: "Work"
		},
		{
			number: "+251922310442",
			name: "Sara Tadesse",
			direction: "missed",
			sim: "SIM 2",
			offsetMs: 6 * hour,
			duration: 0,
			note: null,
			tag: null
		},
		{
			number: "+251911248890",
			name: "Dawit Bekele",
			direction: "outgoing",
			sim: "SIM 1",
			offsetMs: 936e5,
			duration: 122,
			note: null,
			tag: "Work"
		},
		{
			number: "+251933801122",
			name: "Yonas Alemu",
			direction: "incoming",
			sim: "SIM 2",
			offsetMs: 1116e5,
			duration: 640,
			note: "Server migration checklist",
			tag: "Tech"
		},
		{
			number: "+251941505775",
			name: "Melek",
			direction: "incoming",
			sim: "SIM 1",
			offsetMs: 1836e5,
			duration: 315,
			note: null,
			tag: "Family"
		},
		{
			number: "+251918440219",
			name: null,
			direction: "missed",
			sim: "SIM 2",
			offsetMs: 2052e5,
			duration: 0,
			note: "Courier delivery call",
			tag: "Delivery"
		},
		{
			number: "+251912904411",
			name: "Hanna Girma",
			direction: "outgoing",
			sim: "SIM 1",
			offsetMs: 2772e5,
			duration: 280,
			note: "Checked on mom",
			tag: "Family"
		},
		{
			number: "+251933801122",
			name: "Yonas Alemu",
			direction: "outgoing",
			sim: "SIM 2",
			offsetMs: 3492e5,
			duration: 512,
			note: null,
			tag: "Tech"
		},
		{
			number: "+251911248890",
			name: "Dawit Bekele",
			direction: "incoming",
			sim: "SIM 1",
			offsetMs: 4464e5,
			duration: 185,
			note: null,
			tag: "Work"
		},
		{
			number: "+251922310442",
			name: "Sara Tadesse",
			direction: "outgoing",
			sim: "SIM 2",
			offsetMs: 54e7,
			duration: 405,
			note: "Project timeline sync",
			tag: "Work"
		},
		{
			number: "+251912904411",
			name: "Hanna Girma",
			direction: "incoming",
			sim: "SIM 1",
			offsetMs: 9576e5,
			duration: 230,
			note: null,
			tag: "Family"
		},
		{
			number: "+251945001872",
			name: "Abel Tesfaye",
			direction: "outgoing",
			sim: "SIM 1",
			offsetMs: 13104e5,
			duration: 342,
			note: "Used to call every 4 days",
			tag: "Friends"
		},
		{
			number: "+251945001872",
			name: "Abel Tesfaye",
			direction: "incoming",
			sim: "SIM 1",
			offsetMs: 16596e5,
			duration: 218,
			note: null,
			tag: "Friends"
		},
		{
			number: "+251945001872",
			name: "Abel Tesfaye",
			direction: "outgoing",
			sim: "SIM 1",
			offsetMs: 19944e5,
			duration: 175,
			note: null,
			tag: "Friends"
		},
		{
			number: "+251911778899",
			name: "Abela",
			direction: "incoming",
			sim: "SIM 1",
			offsetMs: 108e4,
			duration: 135,
			note: "Called back after 45 days",
			tag: "Friends"
		},
		{
			number: "+251911778899",
			name: "Abela",
			direction: "outgoing",
			sim: "SIM 1",
			offsetMs: 38952e5,
			duration: 190,
			note: "Catch-up call",
			tag: "Friends"
		}
	].map((entry) => {
		const timestamp = Math.round(base - entry.offsetMs);
		return {
			id: makeCallId({
				number: entry.number,
				timestamp,
				direction: entry.direction,
				duration: entry.duration
			}),
			number: entry.number,
			name: entry.name,
			direction: entry.direction,
			sim: entry.sim,
			timestamp,
			duration: entry.duration,
			note: entry.note,
			tag: entry.tag
		};
	});
}
// src/lib/callLogCloudSync.ts
var CLOUD_CALL_SYNC_MAX_CALLS = 5e4;
var CLOUD_CALL_SYNC_COMMIT_MAX_BYTES = 25e5;
var CLOUD_CALL_SYNC_DELETE_PAGE_SIZE = 25;
var PER_CALL_PROTOBUF_OVERHEAD_BYTES = 140;
var BATCH_ENVELOPE_OVERHEAD_BYTES = 256;
var utf8Encoder = new TextEncoder();
var VALID_DIRECTIONS$1 = /* @__PURE__ */ new Set([
	"incoming",
	"outgoing",
	"missed",
	"rejected",
	"blocked",
	"voicemail"
]);
var syncedBatchCacheByUid = /* @__PURE__ */ new Map();
function resetCloudCallBatchCache(uid) {
	if (uid) syncedBatchCacheByUid.delete(uid);
	else syncedBatchCacheByUid.clear();
}
function utf8ByteLength(str) {
	if (!str) return 0;
	return utf8Encoder.encode(str).length;
}
function estimateCompactCallBytes(call) {
	return PER_CALL_PROTOBUF_OVERHEAD_BYTES + utf8ByteLength(call.id) + utf8ByteLength(call.number) + utf8ByteLength(call.name) + utf8ByteLength(call.direction) + utf8ByteLength(call.sim) + utf8ByteLength(call.note) + utf8ByteLength(call.tag) + 16;
}
function computeChunkHash(calls) {
	let hash = 2166136261;
	const feed = (s) => {
		for (let i = 0; i < s.length; i += 1) {
			hash ^= s.charCodeAt(i);
			hash = Math.imul(hash, 16777619);
		}
	};
	for (let i = 0; i < calls.length; i += 1) {
		const c = calls[i];
		feed(c.id);
		feed("|");
		feed(c.number);
		feed("|");
		feed(c.name ?? "");
		feed("|");
		feed(c.direction);
		feed("|");
		feed(c.sim ?? "");
		feed("|");
		feed(String(c.timestamp));
		feed("|");
		feed(String(c.duration));
		feed("|");
		feed(c.note ?? "");
		feed("|");
		feed(c.tag ?? "");
		feed("\n");
	}
	return `${calls.length}:${(hash >>> 0).toString(16)}`;
}
function sanitizeCallForCloud(call) {
	const dir = VALID_DIRECTIONS$1.has(call.direction) ? call.direction : "missed";
	const sim = call.sim === "SIM 1" || call.sim === "SIM 2" ? call.sim : null;
	return {
		id: clampStr(String(call.id || "").trim() || `c_${call.timestamp}`, 128),
		number: clampStr(String(call.number || "").trim(), 40),
		name: typeof call.name === "string" && call.name.trim() ? clampStr(call.name.trim(), 120) : null,
		direction: dir,
		sim,
		timestamp: Number.isFinite(call.timestamp) && call.timestamp > 0 ? Math.round(call.timestamp) : Date.now(),
		duration: Number.isFinite(call.duration) && call.duration > 0 ? Math.round(call.duration) : 0,
		note: typeof call.note === "string" && call.note.trim() ? clampStr(call.note.trim(), 240) : null,
		tag: typeof call.tag === "string" && call.tag.trim() ? clampStr(call.tag.trim(), 48) : null
	};
}
function hydrateCallFromCloud(raw) {
	if (!raw || typeof raw !== "object") return null;
	const obj = raw;
	const id = typeof obj.id === "string" ? obj.id.trim() : "";
	const number = typeof obj.number === "string" ? obj.number.trim() : "";
	const timestamp = Number(obj.timestamp);
	if (!id || !number || !Number.isFinite(timestamp) || timestamp <= 0) return null;
	const rawDir = String(obj.direction || "missed");
	const direction = VALID_DIRECTIONS$1.has(rawDir) ? rawDir : "missed";
	const sim = obj.sim === "SIM 1" || obj.sim === "SIM 2" ? obj.sim : null;
	const duration = Math.max(0, Math.round(Number(obj.duration) || 0));
	return {
		id,
		number,
		name: typeof obj.name === "string" && obj.name.trim() ? obj.name.trim() : null,
		direction,
		sim,
		timestamp: Math.round(timestamp),
		duration,
		note: typeof obj.note === "string" && obj.note.trim() ? obj.note.trim() : null,
		tag: typeof obj.tag === "string" && obj.tag.trim() ? obj.tag.trim() : null
	};
}
/**
* Splits call logs into stable oldest-first chunks bounded by BOTH item count
* (<= CLOUD_CALL_SYNC_BATCH_SIZE) AND estimated Firestore document byte size
* (<= CLOUD_CALL_SYNC_MAX_DOC_BYTES).
*
* Oldest-first ordering keeps earlier batches immutable as new calls arrive,
* so incremental cloud sync only needs to write the trailing batch(es).
*/
function chunkCallsForCloud(calls, options) {
	const maxCalls = Math.max(1, options?.maxCalls ?? 5e4);
	const maxBatchSize = Math.max(1, Math.min(300, options?.maxBatchSize ?? 250));
	const maxDocBytes = Math.max(4096, Math.min(8e5, options?.maxDocBytes ?? 45e4));
	const maxBatches = Math.max(1, Math.min(250, options?.maxBatches ?? 250));
	const dedupedById = /* @__PURE__ */ new Map();
	for (let i = 0; i < calls.length; i += 1) {
		const raw = calls[i];
		if (!raw || typeof raw.number !== "string" || raw.number.trim().length === 0) continue;
		const clean = sanitizeCallForCloud(raw);
		if (!dedupedById.has(clean.id)) dedupedById.set(clean.id, clean);
	}
	const chronological = Array.from(dedupedById.values()).sort((a, b) => b.timestamp - a.timestamp || b.id.localeCompare(a.id)).slice(0, maxCalls).reverse();
	const rawChunks = [];
	let currentCalls = [];
	let currentBytes = BATCH_ENVELOPE_OVERHEAD_BYTES;
	for (let i = 0; i < chronological.length; i += 1) {
		const item = chronological[i];
		const itemBytes = estimateCompactCallBytes(item);
		const wouldExceedCount = currentCalls.length >= maxBatchSize;
		const wouldExceedBytes = currentCalls.length > 0 && currentBytes + itemBytes > maxDocBytes;
		if (wouldExceedCount || wouldExceedBytes) {
			rawChunks.push({
				calls: currentCalls,
				estimatedBytes: currentBytes
			});
			currentCalls = [];
			currentBytes = BATCH_ENVELOPE_OVERHEAD_BYTES;
		}
		currentCalls.push(item);
		currentBytes += itemBytes;
	}
	if (currentCalls.length > 0) rawChunks.push({
		calls: currentCalls,
		estimatedBytes: currentBytes
	});
	const boundedChunks = rawChunks.length > maxBatches ? rawChunks.slice(rawChunks.length - maxBatches) : rawChunks;
	if (boundedChunks.length === 0) boundedChunks.push({
		calls: [],
		estimatedBytes: BATCH_ENVELOPE_OVERHEAD_BYTES
	});
	let totalCalls = 0;
	return {
		batches: boundedChunks.map((chunk, idx) => {
			totalCalls += chunk.calls.length;
			return {
				batchIndex: idx,
				calls: chunk.calls,
				estimatedBytes: chunk.estimatedBytes,
				hash: computeChunkHash(chunk.calls)
			};
		}),
		totalCalls
	};
}
/**
* Partitions write/delete operations into paced commit waves bounded by BOTH
* op count (<= maxOps) AND byte payload (<= maxBytes), staying safely below
* Firestore's 10 MiB commit limit and preventing write spikes.
*/
function partitionCommitWaves(ops, maxOps = 8, maxBytes = CLOUD_CALL_SYNC_COMMIT_MAX_BYTES) {
	const waves = [];
	let current = [];
	let currentBytes = 0;
	for (let i = 0; i < ops.length; i += 1) {
		const op = ops[i];
		const opBytes = Math.max(256, op.estimatedBytes);
		if (current.length > 0 && (current.length >= maxOps || currentBytes + opBytes > maxBytes)) {
			waves.push(current);
			current = [];
			currentBytes = 0;
		}
		current.push(op);
		currentBytes += opBytes;
	}
	if (current.length > 0) waves.push(current);
	return waves;
}
function yieldToEventLoop() {
	return new Promise((resolve) => {
		setTimeout(resolve, 0);
	});
}
function computeCallsSyncFingerprint(calls) {
	const recent = [...calls].sort((a, b) => b.timestamp - a.timestamp).slice(0, CLOUD_CALL_SYNC_MAX_CALLS);
	let annotatedCount = 0;
	let durationSum = 0;
	for (let i = 0; i < recent.length; i += 1) {
		const c = recent[i];
		durationSum += c.duration || 0;
		if (c.note || c.tag || c.name) annotatedCount += 1;
	}
	const first = recent[0];
	const last = recent[recent.length - 1];
	return `${recent.length}:${first?.id ?? ""}:${first?.timestamp ?? 0}:${last?.id ?? ""}:${annotatedCount}:${durationSum}`;
}
function readTimestampMs(raw) {
	if (raw instanceof Timestamp) return raw.toMillis();
	if (raw && typeof raw.toMillis === "function") return raw.toMillis();
	return null;
}
async function pushCallLogsToCloud(uid, calls, options) {
	const path = `users/${uid}/callSyncBatches`;
	const { batches, totalCalls } = chunkCallsForCloud(calls);
	const totalBatches = batches.length;
	const sourcePlatform = isNativeCapacitor() ? "android" : "web";
	try {
		const cached = options?.forceRewriteAll ? void 0 : syncedBatchCacheByUid.get(uid);
		const prevTotalBatches = cached?.totalBatches ?? null;
		const ops = [];
		let skippedBatches = 0;
		for (let idx = 0; idx < batches.length; idx += 1) {
			const chunk = batches[idx];
			const cachedHash = cached?.hashes.get(idx);
			const manifestChanged = idx === 0 && prevTotalBatches !== totalBatches;
			if (Boolean(cached) && cachedHash === chunk.hash && !manifestChanged) {
				skippedBatches += 1;
				continue;
			}
			ops.push({
				kind: "set",
				batchIndex: idx,
				callCount: chunk.calls.length,
				estimatedBytes: chunk.estimatedBytes,
				ref: doc(db, "users", uid, "callSyncBatches", `batch_${idx}`),
				data: {
					uid,
					batchIndex: idx,
					totalBatches,
					calls: chunk.calls,
					sourcePlatform,
					syncedAt: serverTimestamp()
				}
			});
		}
		if (prevTotalBatches !== null && prevTotalBatches > totalBatches) for (let staleIdx = totalBatches; staleIdx < prevTotalBatches; staleIdx += 1) ops.push({
			kind: "delete",
			callCount: 0,
			estimatedBytes: 256,
			ref: doc(db, "users", uid, "callSyncBatches", `batch_${staleIdx}`)
		});
		else if (prevTotalBatches === null) {
			const keepIds = new Set(batches.map((b) => `batch_${b.batchIndex}`));
			const staleQuery = query(collection(db, "users", uid, "callSyncBatches"), where("uid", "==", uid));
			const existingSnap = await getDocs(staleQuery).catch(() => null);
			if (existingSnap) existingSnap.docs.forEach((d) => {
				if (!keepIds.has(d.id)) ops.push({
					kind: "delete",
					callCount: 0,
					estimatedBytes: 256,
					ref: d.ref
				});
			});
		}
		const waves = partitionCommitWaves(ops);
		let completedBatches = skippedBatches;
		let processedCalls = batches.reduce((sum, b) => cached?.hashes.get(b.batchIndex) === b.hash && !(b.batchIndex === 0 && prevTotalBatches !== totalBatches) ? sum + b.calls.length : sum, 0);
		let writtenBatches = 0;
		if (ops.length > 0) options?.onProgress?.({
			phase: "push",
			completedBatches,
			totalBatches,
			processedCalls
		});
		for (let w = 0; w < waves.length; w += 1) {
			const slice = waves[w];
			const batch = writeBatch(db);
			let waveSetCount = 0;
			let waveCalls = 0;
			for (const op of slice) if (op.kind === "set") {
				batch.set(op.ref, op.data);
				waveSetCount += 1;
				waveCalls += op.callCount;
			} else batch.delete(op.ref);
			await batch.commit();
			writtenBatches += waveSetCount;
			completedBatches = Math.min(totalBatches, completedBatches + waveSetCount);
			processedCalls = Math.min(totalCalls, processedCalls + waveCalls);
			options?.onProgress?.({
				phase: "push",
				completedBatches,
				totalBatches,
				processedCalls
			});
			if (w + 1 < waves.length) await yieldToEventLoop();
		}
		const nextHashes = /* @__PURE__ */ new Map();
		for (const chunk of batches) nextHashes.set(chunk.batchIndex, chunk.hash);
		syncedBatchCacheByUid.set(uid, {
			totalBatches,
			hashes: nextHashes
		});
		return {
			uploadedCalls: totalCalls,
			batches: totalBatches,
			writtenBatches,
			skippedBatches,
			syncedAtMs: Date.now()
		};
	} catch (error) {
		if (isFirestoreOfflineError(error)) throw new Error("OFFLINE");
		handleFirestoreError(error, OperationType.WRITE, path);
	}
}
async function pullCallLogsFromCloud(uid, options) {
	const path = `users/${uid}/callSyncBatches`;
	const readBatchDoc = async (batchIndex) => {
		const ref = doc(db, "users", uid, "callSyncBatches", `batch_${batchIndex}`);
		if (options?.preferServer) return getDocFromServer(ref).catch(() => getDoc(ref));
		return getDoc(ref);
	};
	try {
		const firstSnap = await readBatchDoc(0);
		if (!firstSnap.exists()) {
			syncedBatchCacheByUid.set(uid, {
				totalBatches: 0,
				hashes: /* @__PURE__ */ new Map()
			});
			return {
				calls: [],
				syncedAtMs: null,
				sourcePlatform: null,
				batches: 0
			};
		}
		const firstData = firstSnap.data();
		const declaredTotal = Math.max(1, Math.min(250, Math.round(Number(firstData.totalBatches) || 1)));
		const merged = [];
		const pulledHashes = /* @__PURE__ */ new Map();
		let latestMs = null;
		let sourcePlatform = null;
		let completedBatches = 0;
		const ingestBatchData = (idx, data) => {
			const rawCalls = Array.isArray(data.calls) ? data.calls : [];
			const compactForHash = [];
			for (let i = 0; i < rawCalls.length; i += 1) {
				const hydrated = hydrateCallFromCloud(rawCalls[i]);
				if (hydrated) {
					merged.push(hydrated);
					compactForHash.push(sanitizeCallForCloud(hydrated));
				}
			}
			pulledHashes.set(idx, computeChunkHash(compactForHash));
			const ms = readTimestampMs(data.syncedAt);
			if (ms && (latestMs === null || ms > latestMs)) latestMs = ms;
			if (data.sourcePlatform === "android" || data.sourcePlatform === "web") sourcePlatform = data.sourcePlatform;
		};
		ingestBatchData(0, firstData);
		completedBatches = 1;
		options?.onProgress?.({
			phase: "pull",
			completedBatches,
			totalBatches: declaredTotal,
			processedCalls: merged.length
		});
		for (let start = 1; start < declaredTotal; start += 5) {
			const end = Math.min(declaredTotal, start + 5);
			const indices = [];
			for (let idx = start; idx < end; idx += 1) indices.push(idx);
			const snaps = await Promise.all(indices.map((idx) => readBatchDoc(idx)));
			for (let i = 0; i < snaps.length; i += 1) {
				const snap = snaps[i];
				if (snap.exists()) ingestBatchData(indices[i], snap.data());
			}
			completedBatches = end;
			options?.onProgress?.({
				phase: "pull",
				completedBatches,
				totalBatches: declaredTotal,
				processedCalls: merged.length
			});
			if (end < declaredTotal) await yieldToEventLoop();
		}
		syncedBatchCacheByUid.set(uid, {
			totalBatches: declaredTotal,
			hashes: pulledHashes
		});
		return {
			calls: merged,
			syncedAtMs: latestMs,
			sourcePlatform,
			batches: declaredTotal
		};
	} catch (error) {
		if (isFirestoreOfflineError(error)) return {
			calls: [],
			syncedAtMs: null,
			sourcePlatform: null,
			batches: 0
		};
		handleFirestoreError(error, OperationType.GET, path);
	}
}
async function clearCloudCallLogBatches(uid) {
	const path = `users/${uid}/callSyncBatches`;
	try {
		for (let page = 0; page < 20; page += 1) {
			const q = query(collection(db, "users", uid, "callSyncBatches"), where("uid", "==", uid), limit(CLOUD_CALL_SYNC_DELETE_PAGE_SIZE));
			const snap = await getDocs(q);
			if (snap.empty) break;
			const batch = writeBatch(db);
			snap.docs.forEach((d) => batch.delete(d.ref));
			await batch.commit();
			if (snap.docs.length < CLOUD_CALL_SYNC_DELETE_PAGE_SIZE) break;
			await yieldToEventLoop();
		}
		syncedBatchCacheByUid.delete(uid);
	} catch (error) {
		if (isFirestoreOfflineError(error)) throw new Error("You are offline. Connect to clear cloud call logs.");
		handleFirestoreError(error, OperationType.DELETE, path);
	}
}
// src/lib/updateChecker.ts
var LAST_CHECK_AT_KEY = "callanalyzer.updateCheck.lastAt.v1";
var DISMISSED_VERSION_KEY = "callanalyzer.updateCheck.dismissedCode.v1";
function resolveUpdateManifestUrl() {
	const configured = typeof import.meta !== "undefined" && true ? "336643".trim() : "";
	if (configured && isSafeHttpsUrl(configured)) return configured;
	return UPDATE_VERSION_URL;
}
function isSafeHttpsUrl(raw) {
	try {
		return new URL(raw).protocol === "https:";
	} catch {
		return false;
	}
}
function parseUpdateManifest(payload) {
	if (!payload || typeof payload !== "object") return null;
	const obj = payload;
	const versionCode = Number(obj.versionCode);
	const versionName = typeof obj.versionName === "string" ? obj.versionName.trim() : "";
	const apkUrl = typeof obj.apkUrl === "string" ? obj.apkUrl.trim() : "";
	const notes = typeof obj.notes === "string" ? obj.notes.trim() : "";
	const mandatory = Boolean(obj.mandatory);
	if (!Number.isInteger(versionCode) || versionCode <= 0) return null;
	if (!versionName || versionName.length > 40) return null;
	if (!apkUrl || !isSafeHttpsUrl(apkUrl)) return null;
	return {
		versionCode,
		versionName,
		apkUrl,
		notes: notes || "Includes reliability, performance, and privacy improvements.",
		mandatory
	};
}
async function fetchFirestoreReleaseConfig(options) {
	const user = auth.currentUser;
	if (!user || !user.emailVerified) return null;
	try {
		const ref = doc(db, "appConfig", "release");
		const snap = options?.preferServer ? await getDocFromServer(ref).catch(() => getDoc(ref)) : await getDoc(ref);
		if (!snap.exists()) return null;
		const raw = snap.data();
		const parsed = parseUpdateManifest(raw);
		if (!parsed) return null;
		const updatedAt = raw.updatedAt instanceof Timestamp ? raw.updatedAt.toMillis() : raw.updatedAt && typeof raw.updatedAt.toMillis === "function" ? raw.updatedAt.toMillis() : Date.now();
		return {
			...parsed,
			updatedBy: typeof raw.updatedBy === "string" ? raw.updatedBy : "",
			updatedAtMs: updatedAt
		};
	} catch {
		return null;
	}
}
function getLastUpdateCheckAt() {
	try {
		const raw = localStorage.getItem(LAST_CHECK_AT_KEY);
		const parsed = raw ? Number(raw) : 0;
		return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
	} catch {
		return 0;
	}
}
function setLastUpdateCheckAt(ts) {
	try {
		localStorage.setItem(LAST_CHECK_AT_KEY, String(ts));
	} catch {}
}
function getDismissedUpdateCode() {
	try {
		const raw = localStorage.getItem(DISMISSED_VERSION_KEY);
		const parsed = raw ? Number(raw) : 0;
		return Number.isInteger(parsed) && parsed > 0 ? parsed : 0;
	} catch {
		return 0;
	}
}
function dismissUpdateVersionCode(versionCode) {
	try {
		localStorage.setItem(DISMISSED_VERSION_KEY, String(versionCode));
	} catch {}
}
function isUpdateCheckDue(now = Date.now()) {
	const last = getLastUpdateCheckAt();
	return last === 0 || now - last >= 864e5;
}
function evaluateNoticeAgainstCurrentBuild(notice, options) {
	if (notice.versionCode <= 22) return { status: "up-to-date" };
	if (!notice.mandatory && !options?.ignoreDismissed && !options?.force) {
		if (getDismissedUpdateCode() >= notice.versionCode) return { status: "up-to-date" };
	}
	return {
		status: "update-available",
		notice
	};
}
async function checkForAppUpdateDetailed(options) {
	if (typeof navigator !== "undefined" && navigator.onLine === false) return { status: "offline" };
	const firestoreRelease = await fetchFirestoreReleaseConfig({ preferServer: Boolean(options?.force) });
	if (firestoreRelease) {
		setLastUpdateCheckAt(Date.now());
		return evaluateNoticeAgainstCurrentBuild({
			versionCode: firestoreRelease.versionCode,
			versionName: firestoreRelease.versionName,
			apkUrl: firestoreRelease.apkUrl,
			notes: firestoreRelease.notes,
			mandatory: firestoreRelease.mandatory
		}, options);
	}
	const url = resolveUpdateManifestUrl();
	if (!isSafeHttpsUrl(url)) return { status: "unreachable" };
	const controller = new AbortController();
	const timeout = window.setTimeout(() => controller.abort(), 8e3);
	try {
		const requestUrl = `${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}`;
		const response = await fetch(requestUrl, {
			method: "GET",
			cache: "no-store",
			headers: { Accept: "application/json" },
			signal: controller.signal
		});
		if (!response.ok) return { status: "unreachable" };
		const json = await response.json();
		setLastUpdateCheckAt(Date.now());
		const notice = parseUpdateManifest(json);
		if (!notice) return { status: "unreachable" };
		return evaluateNoticeAgainstCurrentBuild(notice, options);
	} catch {
		return { status: "unreachable" };
	} finally {
		window.clearTimeout(timeout);
	}
}
async function checkForAppUpdate(options) {
	const result = await checkForAppUpdateDetailed(options);
	return result.status === "update-available" ? result.notice : null;
}
// src/lib/idbStorage.ts
var DB_NAME = "callanalyzer-eth-db";
var DB_VERSION = 1;
var STORE_NAME = "scoped_data";
var UID_INDEX = "by_uid";
var dbPromise = null;
var memoryFallback = /* @__PURE__ */ new Map();
function makeRecordId(uid, key) {
	return `${uid}::${key}`;
}
function isIndexedDbSupported() {
	try {
		return typeof indexedDB !== "undefined" && indexedDB !== null;
	} catch {
		return false;
	}
}
function openDatabase() {
	if (!isIndexedDbSupported()) return Promise.resolve(null);
	if (dbPromise) return dbPromise;
	dbPromise = new Promise((resolve) => {
		try {
			const request = indexedDB.open(DB_NAME, DB_VERSION);
			request.onupgradeneeded = () => {
				const db = request.result;
				const store = db.objectStoreNames.contains(STORE_NAME) ? request.transaction?.objectStore(STORE_NAME) : db.createObjectStore(STORE_NAME, { keyPath: "id" });
				if (store && !store.indexNames.contains(UID_INDEX)) store.createIndex(UID_INDEX, "uid", { unique: false });
			};
			request.onsuccess = () => {
				const db = request.result;
				db.onversionchange = () => {
					db.close();
					dbPromise = null;
				};
				db.onclose = () => {
					dbPromise = null;
				};
				resolve(db);
			};
			request.onerror = () => {
				dbPromise = null;
				resolve(null);
			};
			request.onblocked = () => {
				dbPromise = null;
				resolve(null);
			};
		} catch {
			dbPromise = null;
			resolve(null);
		}
	});
	return dbPromise;
}
function readLegacyLocalJson(fullKey) {
	try {
		if (typeof localStorage === "undefined") return { found: false };
		const raw = localStorage.getItem(fullKey);
		if (raw === null) return { found: false };
		return {
			found: true,
			value: JSON.parse(raw)
		};
	} catch {
		return { found: false };
	}
}
function removeLegacyLocalKey(fullKey) {
	try {
		if (typeof localStorage === "undefined") return;
		localStorage.removeItem(fullKey);
	} catch {}
}
async function idbGetScoped(uid, key) {
	const id = makeRecordId(uid, key);
	const db = await openDatabase();
	if (!db) return memoryFallback.get(id)?.value;
	return new Promise((resolve) => {
		try {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).get(id);
			req.onsuccess = () => {
				const rec = req.result;
				if (rec) resolve(rec.value);
				else resolve(memoryFallback.get(id)?.value);
			};
			req.onerror = () => {
				resolve(memoryFallback.get(id)?.value);
			};
		} catch {
			dbPromise = null;
			resolve(memoryFallback.get(id)?.value);
		}
	});
}
async function idbSetScoped(uid, key, value) {
	const id = makeRecordId(uid, key);
	const record = {
		id,
		uid,
		key,
		value,
		updatedAt: Date.now()
	};
	memoryFallback.set(id, record);
	const db = await openDatabase();
	if (!db) return false;
	return new Promise((resolve) => {
		try {
			const tx = db.transaction(STORE_NAME, "readwrite");
			tx.objectStore(STORE_NAME).put(record);
			tx.oncomplete = () => resolve(true);
			tx.onerror = () => resolve(false);
			tx.onabort = () => resolve(false);
		} catch {
			dbPromise = null;
			resolve(false);
		}
	});
}
async function idbSetScopedBatch(uid, entries) {
	if (entries.length === 0) return true;
	const now = Date.now();
	const records = entries.map((entry) => {
		const rec = {
			id: makeRecordId(uid, entry.key),
			uid,
			key: entry.key,
			value: entry.value,
			updatedAt: now
		};
		memoryFallback.set(rec.id, rec);
		return rec;
	});
	const db = await openDatabase();
	if (!db) return false;
	return new Promise((resolve) => {
		try {
			const tx = db.transaction(STORE_NAME, "readwrite");
			const store = tx.objectStore(STORE_NAME);
			records.forEach((rec) => store.put(rec));
			tx.oncomplete = () => resolve(true);
			tx.onerror = () => resolve(false);
			tx.onabort = () => resolve(false);
		} catch {
			dbPromise = null;
			resolve(false);
		}
	});
}
async function idbDeleteScoped(uid, key) {
	const id = makeRecordId(uid, key);
	memoryFallback.delete(id);
	const db = await openDatabase();
	if (!db) return;
	return new Promise((resolve) => {
		try {
			const tx = db.transaction(STORE_NAME, "readwrite");
			tx.objectStore(STORE_NAME).delete(id);
			tx.oncomplete = () => resolve();
			tx.onerror = () => resolve();
			tx.onabort = () => resolve();
		} catch {
			dbPromise = null;
			resolve();
		}
	});
}
async function idbGetAllScopedForUser(uid) {
	const result = {};
	memoryFallback.forEach((rec) => {
		if (rec.uid === uid) result[rec.key] = rec.value;
	});
	const db = await openDatabase();
	if (!db) return result;
	return new Promise((resolve) => {
		try {
			const req = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).index(UID_INDEX).getAll(IDBKeyRange.only(uid));
			req.onsuccess = () => {
				(Array.isArray(req.result) ? req.result : []).forEach((row) => {
					if (row && typeof row.key === "string") result[row.key] = row.value;
				});
				resolve(result);
			};
			req.onerror = () => resolve(result);
		} catch {
			dbPromise = null;
			resolve(result);
		}
	});
}
async function idbClearUser(uid) {
	Array.from(memoryFallback.entries()).forEach(([id, rec]) => {
		if (rec.uid === uid) memoryFallback.delete(id);
	});
	const db = await openDatabase();
	if (!db) return;
	return new Promise((resolve) => {
		try {
			const tx = db.transaction(STORE_NAME, "readwrite");
			const store = tx.objectStore(STORE_NAME);
			const cursorReq = store.index(UID_INDEX).openKeyCursor(IDBKeyRange.only(uid));
			cursorReq.onsuccess = () => {
				const cursor = cursorReq.result;
				if (cursor) {
					store.delete(cursor.primaryKey);
					cursor.continue();
				}
			};
			tx.oncomplete = () => resolve();
			tx.onerror = () => resolve();
			tx.onabort = () => resolve();
		} catch {
			dbPromise = null;
			resolve();
		}
	});
}
async function getScopedWithLegacyMigration(uid, key, fallback) {
	const existing = await idbGetScoped(uid, key);
	const legacyFullKey = `callanalyzer.u.${uid}.${key}`;
	if (existing !== void 0) {
		if (await openDatabase()) removeLegacyLocalKey(legacyFullKey);
		return existing;
	}
	const legacy = readLegacyLocalJson(legacyFullKey);
	if (legacy.found && legacy.value !== void 0) {
		if (await idbSetScoped(uid, key, legacy.value)) removeLegacyLocalKey(legacyFullKey);
		return legacy.value;
	}
	return fallback;
}
async function migrateUserLocalStorageToIdb(uid, keepLocalKeys = /* @__PURE__ */ new Set(["pinLockout", "welcomeDismissed"])) {
	const existing = await idbGetAllScopedForUser(uid);
	const prefix = `callanalyzer.u.${uid}.`;
	const matchingKeys = [];
	try {
		if (typeof localStorage !== "undefined") for (let i = 0; i < localStorage.length; i += 1) {
			const fullKey = localStorage.key(i);
			if (!fullKey || !fullKey.startsWith(prefix)) continue;
			const suffix = fullKey.slice(prefix.length);
			if (!suffix || keepLocalKeys.has(suffix)) continue;
			matchingKeys.push({
				fullKey,
				suffix
			});
		}
	} catch {
		return existing;
	}
	if (matchingKeys.length === 0) return existing;
	const toWrite = [];
	const keysToRemove = [];
	matchingKeys.forEach(({ fullKey, suffix }) => {
		keysToRemove.push(fullKey);
		if (Object.prototype.hasOwnProperty.call(existing, suffix)) return;
		const parsed = readLegacyLocalJson(fullKey);
		if (parsed.found) {
			existing[suffix] = parsed.value;
			toWrite.push({
				key: suffix,
				value: parsed.value
			});
		}
	});
	if (toWrite.length > 0) {
		if (await idbSetScopedBatch(uid, toWrite)) keysToRemove.forEach(removeLegacyLocalKey);
	} else if (keysToRemove.length > 0) {
		if (await openDatabase()) keysToRemove.forEach(removeLegacyLocalKey);
	}
	return existing;
}
function clearLegacyUserLocalStorage(uid) {
	const prefix = `callanalyzer.u.${uid}.`;
	try {
		if (typeof localStorage === "undefined") return;
		const keys = [];
		for (let i = 0; i < localStorage.length; i += 1) {
			const k = localStorage.key(i);
			if (k && k.startsWith(prefix)) keys.push(k);
		}
		keys.forEach((k) => {
			try {
				localStorage.removeItem(k);
			} catch {}
		});
	} catch {}
}
// src/store/defaults.ts
var DEFAULT_SIM_LABELS = {
	sim1Label: "ETC",
	sim2Label: "SFC"
};
var DEFAULT_CALENDAR_PREFS = {
	defaultLang: "english",
	defaultGeezNumerals: false,
	dateDisplay: "ec-first"
};
var DEFAULT_REMINDER_PREFS = {
	callbackDelayMinutes: 15,
	missedCallReminderEnabled: true,
	missedCallReminderDelayMinutes: 7,
	onlySavedContactsReminder: false,
	weeklyReconnectGoal: 3,
	eventLeadDays: 7,
	quietContactDays: 30,
	quietHoursEnabled: false,
	quietStartHour: 22,
	quietEndHour: 7
};
var DEFAULT_ALERT_TYPE_PREFS = {
	missedCalls: true,
	scheduledCalls: true,
	birthdays: true,
	holidays: true,
	quietContacts: false,
	longGapCalls: true,
	longGapDays: 30,
	morningSummary: true,
	morningSummaryHour: 8
};
var DEFAULT_VOICE_BUNDLES = {
	sim1: {
		enabled: false,
		name: "SIM 1 Monthly Package",
		totalMinutes: 200,
		priceEtb: 100,
		startedAt: 0,
		expiresAt: 0
	},
	sim2: {
		enabled: false,
		name: "SIM 2 Monthly Package",
		totalMinutes: 150,
		priceEtb: 85,
		startedAt: 0,
		expiresAt: 0
	}
};
var DEFAULT_STREAKS = {
	currentStreak: 0,
	longestStreak: 0,
	lastActiveDate: null,
	totalActiveDays: 0
};
var DEFAULT_CALLS_TAB_STATE = {
	lastOpenedAt: 0,
	unseenCallIds: []
};
var DEFAULT_RECONNECT_PROGRESS = {
	weekKey: "",
	contactedKeys: []
};
var DEFAULT_SETTINGS_SECTIONS = [];
// src/store/sanitizers.ts
var VALID_SETTINGS_SECTIONS = /* @__PURE__ */ new Set([
	"score_badges",
	"appearance",
	"security",
	"sim_tariffs",
	"reminders",
	"calendar",
	"backup",
	"about"
]);
var VALID_POINTS_REASONS = /* @__PURE__ */ new Set([
	"daily_open",
	"quick_callback",
	"call_tag_or_note",
	"streak_bonus",
	"contact_milestone",
	"wish_opened",
	"reconnect_contact"
]);
var VALID_WISH_CHANNELS = /* @__PURE__ */ new Set([
	"sms",
	"whatsapp",
	"telegram",
	"instagram",
	"copy"
]);
var VALID_DIRECTIONS = /* @__PURE__ */ new Set([
	"incoming",
	"outgoing",
	"missed",
	"rejected",
	"blocked",
	"voicemail"
]);
function sanitizeTariffs(t) {
	const sim1 = Number(t?.sim1RatePerMin);
	const sim2 = Number(t?.sim2RatePerMin);
	const budget = Number(t?.monthlyBudgetEtb);
	return {
		sim1RatePerMin: Math.max(0, Math.min(1e3, Number.isFinite(sim1) ? sim1 : 0)),
		sim2RatePerMin: Math.max(0, Math.min(1e3, Number.isFinite(sim2) ? sim2 : 0)),
		billingMode: t?.billingMode === "per-minute" ? "per-minute" : "per-second",
		monthlyBudgetEtb: Math.max(0, Math.min(1e6, Number.isFinite(budget) ? budget : 0))
	};
}
function sanitizeSimLabels(s) {
	const raw1 = typeof s?.sim1Label === "string" && s.sim1Label.trim() ? s.sim1Label.trim() : DEFAULT_SIM_LABELS.sim1Label;
	const raw2 = typeof s?.sim2Label === "string" && s.sim2Label.trim() ? s.sim2Label.trim() : DEFAULT_SIM_LABELS.sim2Label;
	return {
		sim1Label: clampStr(formatCarrierShort(raw1) || raw1, 40) || DEFAULT_SIM_LABELS.sim1Label,
		sim2Label: clampStr(formatCarrierShort(raw2) || raw2, 40) || DEFAULT_SIM_LABELS.sim2Label
	};
}
function sanitizeCalendarPrefs(c) {
	return {
		defaultLang: c?.defaultLang === "amharic" ? "amharic" : "english",
		defaultGeezNumerals: Boolean(c?.defaultGeezNumerals),
		dateDisplay: c?.dateDisplay === "both" ? "both" : "ec-first"
	};
}
function sanitizeReminderPrefs(r) {
	const callbackRaw = Number(r?.callbackDelayMinutes);
	const leadRaw = Number(r?.eventLeadDays);
	const quietDaysRaw = Number(r?.quietContactDays);
	const startRaw = Number(r?.quietStartHour);
	const endRaw = Number(r?.quietEndHour);
	const rawMissedDelay = Number(r?.missedCallReminderDelayMinutes);
	const missedCallReminderDelayMinutes = rawMissedDelay === 5 ? 5 : rawMissedDelay === 10 ? 10 : 7;
	const goalRaw = Number(r?.weeklyReconnectGoal);
	const weeklyReconnectGoal = Number.isFinite(goalRaw) ? Math.max(1, Math.min(14, Math.round(goalRaw))) : 3;
	return {
		callbackDelayMinutes: Math.max(5, Math.min(1440, Math.round(Number.isFinite(callbackRaw) && callbackRaw > 0 ? callbackRaw : 15))),
		missedCallReminderEnabled: typeof r?.missedCallReminderEnabled === "boolean" ? r.missedCallReminderEnabled : true,
		missedCallReminderDelayMinutes,
		onlySavedContactsReminder: Boolean(r?.onlySavedContactsReminder),
		weeklyReconnectGoal,
		eventLeadDays: Math.max(0, Math.min(60, Math.round(Number.isFinite(leadRaw) ? leadRaw : 7))),
		quietContactDays: Math.max(3, Math.min(180, Math.round(Number.isFinite(quietDaysRaw) && quietDaysRaw > 0 ? quietDaysRaw : 30))),
		quietHoursEnabled: Boolean(r?.quietHoursEnabled),
		quietStartHour: Math.max(0, Math.min(23, Number.isFinite(startRaw) ? Math.round(startRaw) : 22)),
		quietEndHour: Math.max(0, Math.min(23, Number.isFinite(endRaw) ? Math.round(endRaw) : 7))
	};
}
function sanitizeAlertTypePrefs(a) {
	const rawGap = Number(a?.longGapDays);
	const longGapDays = Number.isFinite(rawGap) ? Math.max(7, Math.min(180, Math.round(rawGap))) : DEFAULT_ALERT_TYPE_PREFS.longGapDays ?? 30;
	const rawMorningHour = Number(a?.morningSummaryHour);
	const morningSummaryHour = Number.isFinite(rawMorningHour) ? Math.max(5, Math.min(12, Math.round(rawMorningHour))) : DEFAULT_ALERT_TYPE_PREFS.morningSummaryHour ?? 8;
	return {
		missedCalls: typeof a?.missedCalls === "boolean" ? a.missedCalls : DEFAULT_ALERT_TYPE_PREFS.missedCalls,
		scheduledCalls: typeof a?.scheduledCalls === "boolean" ? a.scheduledCalls : DEFAULT_ALERT_TYPE_PREFS.scheduledCalls,
		birthdays: typeof a?.birthdays === "boolean" ? a.birthdays : DEFAULT_ALERT_TYPE_PREFS.birthdays,
		holidays: typeof a?.holidays === "boolean" ? a.holidays : DEFAULT_ALERT_TYPE_PREFS.holidays,
		quietContacts: typeof a?.quietContacts === "boolean" ? a.quietContacts : DEFAULT_ALERT_TYPE_PREFS.quietContacts,
		longGapCalls: typeof a?.longGapCalls === "boolean" ? a.longGapCalls : DEFAULT_ALERT_TYPE_PREFS.longGapCalls ?? true,
		longGapDays,
		morningSummary: typeof a?.morningSummary === "boolean" ? a.morningSummary : DEFAULT_ALERT_TYPE_PREFS.morningSummary ?? true,
		morningSummaryHour
	};
}
function sanitizeVoiceBundleSlot(slot, fallback) {
	const rawName = typeof slot?.name === "string" ? slot.name : fallback.name;
	const rawTotal = Number(slot?.totalMinutes ?? fallback.totalMinutes);
	const rawPrice = Number(slot?.priceEtb ?? fallback.priceEtb);
	const rawStarted = Number(slot?.startedAt ?? fallback.startedAt);
	const rawExpires = Number(slot?.expiresAt ?? fallback.expiresAt);
	return {
		enabled: Boolean(slot?.enabled),
		name: clampStr(rawName.trim(), 60),
		totalMinutes: Math.max(0, Math.min(1e5, Number.isFinite(rawTotal) ? rawTotal : 0)),
		priceEtb: Math.max(0, Math.min(1e6, Number.isFinite(rawPrice) ? rawPrice : 0)),
		startedAt: Math.max(0, Math.round(Number.isFinite(rawStarted) ? rawStarted : 0)),
		expiresAt: Math.max(0, Math.round(Number.isFinite(rawExpires) ? rawExpires : 0))
	};
}
function sanitizeVoiceBundles(vb) {
	return {
		sim1: sanitizeVoiceBundleSlot(vb?.sim1, DEFAULT_VOICE_BUNDLES.sim1),
		sim2: sanitizeVoiceBundleSlot(vb?.sim2, DEFAULT_VOICE_BUNDLES.sim2)
	};
}
function sanitizeStreaks(raw) {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { ...DEFAULT_STREAKS };
	const obj = raw;
	const current = Math.max(0, Math.round(Number(obj.currentStreak) || 0));
	return {
		currentStreak: current,
		longestStreak: Math.max(current, Math.round(Number(obj.longestStreak) || 0)),
		lastActiveDate: typeof obj.lastActiveDate === "string" && obj.lastActiveDate.trim() ? obj.lastActiveDate.trim() : null,
		totalActiveDays: typeof obj.totalActiveDays === "number" && Number.isFinite(obj.totalActiveDays) ? Math.max(0, Math.round(obj.totalActiveDays)) : 0
	};
}
function sanitizeBadges(raw) {
	if (!Array.isArray(raw)) return [];
	return raw.filter((item) => Boolean(item && typeof item === "object" && typeof item.id === "string")).map((item) => ({
		id: item.id,
		...typeof item.title === "string" ? { title: item.title } : {},
		...typeof item.description === "string" ? { description: item.description } : {},
		unlockedAt: Number(item.unlockedAt) || Date.now()
	}));
}
function sanitizePointsHistory(raw) {
	if (!Array.isArray(raw)) return [];
	const byId = /* @__PURE__ */ new Map();
	raw.forEach((item) => {
		if (!item || typeof item !== "object" || Array.isArray(item)) return;
		const rec = item;
		if (typeof rec.id !== "string" || !rec.id.trim()) return;
		const points = Math.max(0, Math.round(Number(rec.points) || 0));
		if (points <= 0) return;
		const timestamp = typeof rec.timestamp === "number" && Number.isFinite(rec.timestamp) && rec.timestamp > 0 ? Math.round(rec.timestamp) : Date.now();
		const eatDate = typeof rec.eatDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rec.eatDate.trim()) ? rec.eatDate.trim() : toEatDateString(timestamp);
		const reason = typeof rec.reason === "string" && VALID_POINTS_REASONS.has(rec.reason) ? rec.reason : "daily_open";
		if (!byId.has(rec.id)) byId.set(rec.id, {
			id: rec.id,
			reason,
			points,
			label: typeof rec.label === "string" && rec.label.trim() ? rec.label.trim() : "Points activity",
			timestamp,
			eatDate,
			...typeof rec.meta === "string" && rec.meta.trim() ? { meta: rec.meta.trim() } : {}
		});
	});
	return Array.from(byId.values()).sort((a, b) => b.timestamp - a.timestamp);
}
function sanitizeContactMilestones(raw) {
	if (!Array.isArray(raw)) return [];
	const byId = /* @__PURE__ */ new Map();
	raw.forEach((item) => {
		if (!item || typeof item !== "object" || Array.isArray(item)) return;
		const rec = item;
		if (typeof rec.id !== "string" || !rec.id.trim()) return;
		if (typeof rec.contactKey !== "string" || !rec.contactKey.trim()) return;
		const days = Math.round(Number(rec.days) || 0);
		if (!Number.isFinite(days) || days < 1) return;
		const streakStartDate = typeof rec.streakStartDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rec.streakStartDate.trim()) ? rec.streakStartDate.trim() : "";
		const reachedDate = typeof rec.reachedDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rec.reachedDate.trim()) ? rec.reachedDate.trim() : streakStartDate || toEatDateString();
		const awardedAt = typeof rec.awardedAt === "number" && Number.isFinite(rec.awardedAt) && rec.awardedAt > 0 ? Math.round(rec.awardedAt) : Date.now();
		const celebratedAt = typeof rec.celebratedAt === "number" && Number.isFinite(rec.celebratedAt) && rec.celebratedAt > 0 ? Math.round(rec.celebratedAt) : null;
		if (!byId.has(rec.id)) byId.set(rec.id, {
			id: rec.id,
			contactKey: rec.contactKey,
			days,
			streakStartDate: streakStartDate || reachedDate,
			reachedDate,
			badgeId: typeof rec.badgeId === "string" && rec.badgeId.trim() ? rec.badgeId.trim() : `contact_${days}d`,
			badgeTitle: typeof rec.badgeTitle === "string" && rec.badgeTitle.trim() ? rec.badgeTitle.trim() : `${days}-Day Milestone`,
			points: Math.max(0, Math.round(Number(rec.points) || 0)),
			awardedAt,
			celebratedAt
		});
	});
	return Array.from(byId.values()).sort((a, b) => b.awardedAt - a.awardedAt || b.days - a.days);
}
function sanitizeCallsTabState(raw) {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { ...DEFAULT_CALLS_TAB_STATE };
	const obj = raw;
	return {
		lastOpenedAt: typeof obj.lastOpenedAt === "number" && Number.isFinite(obj.lastOpenedAt) && obj.lastOpenedAt > 0 ? Math.round(obj.lastOpenedAt) : 0,
		unseenCallIds: Array.isArray(obj.unseenCallIds) ? Array.from(new Set(obj.unseenCallIds.filter((id) => typeof id === "string" && id.trim().length > 0))).slice(0, 500) : []
	};
}
function sanitizeWishTemplates(raw) {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
	const out = {};
	Object.entries(raw).forEach(([key, val]) => {
		if (typeof val !== "string") return;
		const cleanKey = clampStr(key.trim(), 120);
		const cleanVal = clampStr(val.trim(), 1e3);
		if (cleanKey && cleanVal) out[cleanKey] = cleanVal;
	});
	return out;
}
function sanitizeSentWishes(raw) {
	if (!Array.isArray(raw)) return [];
	const byId = /* @__PURE__ */ new Map();
	raw.forEach((item, index) => {
		if (!item || typeof item !== "object" || Array.isArray(item)) return;
		const rec = item;
		const contactKey = typeof rec.contactKey === "string" ? clampStr(rec.contactKey.trim(), 64) : "";
		const occasionKey = typeof rec.occasionKey === "string" ? clampStr(rec.occasionKey.trim(), 120) : "";
		const year = Math.round(Number(rec.year) || 0);
		if (!contactKey || !occasionKey || year < 1900 || year > 2500) return;
		const channel = typeof rec.channel === "string" && VALID_WISH_CHANNELS.has(rec.channel) ? rec.channel : "copy";
		const timestamp = typeof rec.timestamp === "number" && Number.isFinite(rec.timestamp) && rec.timestamp > 0 ? Math.round(rec.timestamp) : Date.now();
		const id = typeof rec.id === "string" && rec.id.trim() ? clampStr(rec.id.trim(), 160) : `${contactKey}|${occasionKey}|${year}|${index}`;
		if (!byId.has(id)) byId.set(id, {
			id,
			contactKey,
			occasionKey,
			year,
			channel,
			timestamp
		});
	});
	return Array.from(byId.values()).sort((a, b) => b.timestamp - a.timestamp);
}
function sanitizeSnoozedQuietUntil(raw) {
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
	const out = {};
	Object.entries(raw).forEach(([key, val]) => {
		const cleanKey = clampStr(key.trim(), 64);
		const until = Number(val);
		if (cleanKey && Number.isFinite(until) && until > 0) out[cleanKey] = Math.round(until);
	});
	return out;
}
function sanitizeReconnectProgress(raw) {
	const currentWeek = getEatWeekKey();
	if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {
		...DEFAULT_RECONNECT_PROGRESS,
		weekKey: currentWeek
	};
	const obj = raw;
	const rawWeekKey = typeof obj.weekKey === "string" ? obj.weekKey.trim().slice(0, 16) : "";
	if (!rawWeekKey || rawWeekKey !== currentWeek) return {
		weekKey: currentWeek,
		contactedKeys: []
	};
	return {
		weekKey: rawWeekKey,
		contactedKeys: Array.isArray(obj.contactedKeys) ? Array.from(new Set(obj.contactedKeys.filter((k) => typeof k === "string" && k.trim().length > 0).map((k) => clampStr(k.trim(), 64)))).slice(0, 200) : []
	};
}
function sanitizeExpandedSettingsSections(raw) {
	if (!Array.isArray(raw)) return [];
	return Array.from(new Set(raw.filter((v) => typeof v === "string" && VALID_SETTINGS_SECTIONS.has(v))));
}
function healCallRecord(call) {
	const name = call.name ? decodeIfQuotedPrintableText(call.name) : null;
	const note = call.note ? decodeIfQuotedPrintableText(call.note) : null;
	const tag = call.tag ? decodeIfQuotedPrintableText(call.tag) : null;
	const direction = VALID_DIRECTIONS.has(call.direction) ? call.direction : "missed";
	if (name === call.name && note === call.note && tag === call.tag && direction === call.direction) return call;
	return {
		...call,
		name,
		note,
		tag,
		direction
	};
}
function healContactProfile(profile) {
	const name = decodeIfQuotedPrintableText(profile.name);
	const tag = decodeIfQuotedPrintableText(profile.tag);
	const notes = decodeIfQuotedPrintableText(profile.notes);
	const telegramUsername = sanitizeSocialUsername(profile.telegramUsername ?? "");
	const instagramUsername = sanitizeSocialUsername(profile.instagramUsername ?? "");
	const next = {
		...profile,
		name,
		tag,
		notes
	};
	if (telegramUsername) next.telegramUsername = telegramUsername;
	else delete next.telegramUsername;
	if (instagramUsername) next.instagramUsername = instagramUsername;
	else delete next.instagramUsername;
	if (profile.isPrimary === true) next.isPrimary = true;
	else delete next.isPrimary;
	return next;
}
function healScheduledCall(item) {
	const name = item.name ? decodeIfQuotedPrintableText(item.name) : null;
	const note = item.note ? decodeIfQuotedPrintableText(item.note) : null;
	if (name === item.name && note === item.note) return item;
	return {
		...item,
		name,
		note
	};
}
// src/store/CallsContext.tsx
var import_jsx_runtime = require_jsx_runtime();
var THEME_KEY = "callanalyzer.theme.v3";
var LEGACY_THEME_KEY = "callanalyzer.theme.v2";
var LEGACY_PREFERRED_DARK_THEME_KEY = "callanalyzer.preferredDarkTheme.v1";
var FONT_SCALE_KEY = "callanalyzer.fontSize.v1";
var FONT_FAMILY_KEY = "callanalyzer.fontFamily.v1";
var DATE_HEADER_STYLE_KEY = "callanalyzer.dateHeaderStyle.v1";
var QUICK_ACTIONS_STYLE_KEY = "callanalyzer.quickActionsStyle.v1";
var SAVED_CONTACTS_LAYOUT_KEY = "callanalyzer.savedContactsLayout.v1";
var DEFAULTS_MIGRATION_V109_KEY = "callanalyzer.defaults_migration.v109";
var PHOTO_CLEARED_SENTINEL = "__none__";
var DISMISSED_BROADCASTS_PREFIX = "callanalyzer.dismissedBroadcasts.v1.";
var SEEN_BROADCAST_POPS_PREFIX = "callanalyzer.seenBroadcastPops.v1.";
var CUSTOM_TAGS_KEY = "callanalyzer.customTags.v1";
function applyOneTimeDefaultsMigration() {
	try {
		if (typeof localStorage === "undefined") return;
		if (localStorage.getItem(DEFAULTS_MIGRATION_V109_KEY) === "1") return;
		localStorage.setItem(FONT_SCALE_KEY, "large");
		localStorage.setItem(FONT_FAMILY_KEY, "outfit");
		localStorage.setItem(DATE_HEADER_STYLE_KEY, "calls-strip");
		localStorage.setItem("callanalyzer.ui_sounds.v1", "0");
		localStorage.setItem(QUICK_ACTIONS_STYLE_KEY, "speed-dial");
		localStorage.setItem(DEFAULTS_MIGRATION_V109_KEY, "1");
	} catch {}
}
var LEGACY_UNSCOPED_KEYS = [
	"callanalyzer.calls.v1",
	"callanalyzer.favorites.v1",
	"callanalyzer.profile.v1",
	"callanalyzer.tariffs.v1",
	"callanalyzer.dismissedMissed.v1",
	"callanalyzer.contacts.v1",
	"callanalyzer.notifications.v1",
	"callanalyzer.scheduledCalls.v1",
	"callanalyzer.simLabels.v1",
	"callanalyzer.calendarPrefs.v1",
	"callanalyzer.reminderPrefs.v1",
	"callanalyzer.privacyMode.v1",
	"callanalyzer.pinHash.v1",
	"callanalyzer.voiceBundles.v1",
	"callanalyzer.welcomeDismissed.v2"
];
var SCOPED_SUFFIXES = [
	"calls",
	"contacts",
	"scheduledCalls",
	"favorites",
	"dismissedMissed",
	"mutedAlerts",
	"tariffs",
	"simLabels",
	"calendarPrefs",
	"reminderPrefs",
	"voiceBundles",
	"profile",
	"userPhone",
	"photoUrl",
	"userBio",
	"profileUpdatedAt",
	"notifications",
	"privacyMode",
	"pinHash",
	"pinLockout",
	"welcomeDismissed",
	"pendingRegistration",
	"streaks",
	"badges",
	"pointsHistory",
	"contactMilestones",
	"callsTabState",
	"wishTemplates",
	"sentWishes",
	"snoozedQuietUntil",
	"reconnectProgress",
	"expandedSettingsSections"
];
function userStorageKey(uid, suffix) {
	return `callanalyzer.u.${uid}.${suffix}`;
}
function detectAuthProvider(user) {
	return user.providerData.some((p) => p.providerId === "google.com") ? "google" : "password";
}
var CACHED_SESSION_KEY = "callanalyzer.cachedSession.v1";
var SESSION_HINT_KEY = "callanalyzer.sessionHint.v1";
function readCachedSessionMeta() {
	try {
		if (typeof localStorage === "undefined") return null;
		const raw = localStorage.getItem(CACHED_SESSION_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed.uid !== "string" || !parsed.uid.trim() || parsed.emailVerified !== true) return null;
		return {
			uid: parsed.uid.trim(),
			displayName: typeof parsed.displayName === "string" ? parsed.displayName : null,
			email: typeof parsed.email === "string" ? parsed.email : null,
			photoURL: typeof parsed.photoURL === "string" ? parsed.photoURL : null,
			emailVerified: true,
			providerId: parsed.providerId === "google" || parsed.providerId === "password" ? parsed.providerId : null
		};
	} catch {
		return null;
	}
}
function writeCachedSessionMeta(meta) {
	try {
		if (typeof localStorage === "undefined") return;
		if (!meta || !meta.emailVerified || !meta.uid) {
			localStorage.removeItem(CACHED_SESSION_KEY);
			return;
		}
		localStorage.setItem(CACHED_SESSION_KEY, JSON.stringify(meta));
	} catch {}
}
function writeSessionHintStorage(signedIn) {
	try {
		if (typeof localStorage === "undefined") return;
		if (signedIn) localStorage.setItem(SESSION_HINT_KEY, "1");
		else localStorage.removeItem(SESSION_HINT_KEY);
	} catch {}
}
function mapFirebaseAuthError(error, fallback) {
	switch (error?.code ?? "") {
		case "auth/email-already-in-use": return "An account with this email already exists. Try signing in instead.";
		case "auth/invalid-email": return "Please enter a valid email address.";
		case "auth/weak-password": return "Password must be at least 6 characters long.";
		case "auth/invalid-credential":
		case "auth/wrong-password":
		case "auth/user-not-found": return "Incorrect email or password. Check your details or use Forgot password.";
		case "auth/operation-not-allowed": return "Email/Password sign-in is not enabled yet in Firebase Console Authentication.";
		case "auth/too-many-requests": return "Too many attempts. Please wait a moment and try again.";
		case "auth/user-disabled": return "This account has been disabled.";
		case "auth/network-request-failed": return isNativeCapacitor() ? "Network error connecting to Firebase. Check your Wi-Fi/mobile data and confirm INTERNET permission is enabled in the APK." : "Network error. Check your connection and try again.";
		default: return fallback;
	}
}
var DEVICE_META_SCOPE = "__device__";
var CallsContext = (0, import_react.createContext)(null);
function readJson(key, fallback) {
	try {
		const raw = localStorage.getItem(key);
		if (!raw) return fallback;
		return JSON.parse(raw);
	} catch {
		return fallback;
	}
}
function writeJson(key, value) {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch {}
}
function removeStorageKey(key) {
	try {
		localStorage.removeItem(key);
	} catch {}
}
function clearLegacyUnscopedKeys() {
	LEGACY_UNSCOPED_KEYS.forEach(removeStorageKey);
}
async function clearUserScopedStorage(uid) {
	await idbClearUser(uid);
	clearLegacyUserLocalStorage(uid);
	SCOPED_SUFFIXES.forEach((suffix) => removeStorageKey(userStorageKey(uid, suffix)));
}
var DEFAULT_AUTO_LOCK_MINUTES = 5;
function sanitizeAutoLockMinutes(raw) {
	if (raw === 0 || raw === 1 || raw === 5 || raw === 15) return raw;
	return DEFAULT_AUTO_LOCK_MINUTES;
}
function createEmptySnapshot() {
	return {
		calls: [],
		contacts: {},
		scheduledCalls: [],
		favoritesArray: [],
		dismissedMissedArray: [],
		mutedAlertKeys: [],
		tariffs: { ...DEFAULT_TARIFFS },
		simLabels: { ...DEFAULT_SIM_LABELS },
		calendarPrefs: { ...DEFAULT_CALENDAR_PREFS },
		reminderPrefs: { ...DEFAULT_REMINDER_PREFS },
		alertTypePrefs: { ...DEFAULT_ALERT_TYPE_PREFS },
		alertSnoozedDate: null,
		readAlertKeys: [],
		voiceBundles: sanitizeVoiceBundles(DEFAULT_VOICE_BUNDLES),
		callLogSyncEnabled: false,
		includeHiddenCallNumbers: true,
		profileName: "",
		userPhone: null,
		userPhoneExplicitlySet: false,
		userPhotoUrl: null,
		userPhotoExplicitlySet: false,
		userBio: "",
		profileUpdatedAt: 0,
		notificationsEnabled: true,
		pinHash: "",
		autoLockMinutes: DEFAULT_AUTO_LOCK_MINUTES,
		streaks: { ...DEFAULT_STREAKS },
		badges: [],
		pointsHistory: [],
		contactMilestones: [],
		callsTabState: { ...DEFAULT_CALLS_TAB_STATE },
		wishTemplates: {},
		sentWishes: [],
		snoozedQuietUntil: {},
		reconnectProgress: {
			...DEFAULT_RECONNECT_PROGRESS,
			weekKey: getEatWeekKey()
		},
		expandedSettingsSections: [...DEFAULT_SETTINGS_SECTIONS]
	};
}
async function readScopedUserStateAsync(uid) {
	const data = await migrateUserLocalStorageToIdb(uid);
	const pick = (key, fallback) => Object.prototype.hasOwnProperty.call(data, key) && data[key] !== void 0 ? data[key] : fallback;
	const rawContacts = pick("contacts", {});
	const healedContacts = {};
	let removedSampleContacts = false;
	if (rawContacts && typeof rawContacts === "object") Object.entries(rawContacts).forEach(([k, profile]) => {
		if (profile && typeof profile === "object") {
			const healed = healContactProfile(profile);
			if (isLegacySampleContactProfile(healed)) {
				removedSampleContacts = true;
				return;
			}
			healedContacts[k] = healed;
		}
	});
	const rawCalls = pick("calls", []);
	const rawScheduled = pick("scheduledCalls", []);
	const rawFavorites = pick("favorites", []);
	const rawDismissed = pick("dismissedMissed", []);
	const rawMuted = pick("mutedAlerts", []);
	const rawProfile = pick("profile", "");
	const rawPhone = pick("userPhone", void 0);
	const rawPhoto = pick("photoUrl", void 0);
	const rawBio = pick("userBio", "");
	const rawProfileUpdatedAt = pick("profileUpdatedAt", 0);
	const rawPinHash = pick("pinHash", "");
	const rawAutoLockMinutes = pick("autoLockMinutes", DEFAULT_AUTO_LOCK_MINUTES);
	const rawStreaks = pick("streaks", DEFAULT_STREAKS);
	const rawBadges = pick("badges", []);
	const rawPointsHistory = pick("pointsHistory", []);
	const rawContactMilestones = pick("contactMilestones", []);
	const rawCallsTabState = pick("callsTabState", DEFAULT_CALLS_TAB_STATE);
	const rawAlertTypePrefs = pick("alertTypePrefs", {});
	const rawAlertSnoozedDate = pick("alertSnoozedDate", null);
	const rawReadAlertKeys = pick("readAlertKeys", []);
	const rawWishTemplates = pick("wishTemplates", {});
	const rawSentWishes = pick("sentWishes", []);
	const rawSnoozedQuietUntil = pick("snoozedQuietUntil", {});
	const rawReconnectProgress = pick("reconnectProgress", DEFAULT_RECONNECT_PROGRESS);
	const rawExpandedSections = pick("expandedSettingsSections", DEFAULT_SETTINGS_SECTIONS);
	const rawPendingReg = pick("pendingRegistration", null);
	const pendingReg = rawPendingReg && typeof rawPendingReg === "object" && typeof rawPendingReg.phone === "string" ? rawPendingReg : null;
	const allHealedCalls = Array.isArray(rawCalls) ? rawCalls.map(healCallRecord) : [];
	const cleanedCalls = allHealedCalls.filter((call) => !isLegacySampleCall(call));
	const removedSampleCalls = cleanedCalls.length !== allHealedCalls.length;
	const allHealedScheduled = Array.isArray(rawScheduled) ? rawScheduled.map(healScheduledCall) : [];
	const cleanedScheduled = allHealedScheduled.filter((s) => !isLegacySampleScheduledCall(s));
	const removedSampleScheduled = cleanedScheduled.length !== allHealedScheduled.length;
	const remainingCallKeys = new Set(cleanedCalls.map((c) => getContactKey(c.number)));
	const rawFavArray = Array.isArray(rawFavorites) ? rawFavorites : [];
	const cleanedFavorites = removedSampleContacts || removedSampleCalls ? rawFavArray.filter((fav) => {
		const favKey = getContactKey(fav);
		return !LEGACY_SAMPLE_FAVORITE_KEYS.has(favKey) || remainingCallKeys.has(favKey) || Boolean(healedContacts[favKey]);
	}) : rawFavArray;
	const removedSampleFavorites = cleanedFavorites.length !== rawFavArray.length;
	if (removedSampleContacts || removedSampleCalls || removedSampleScheduled || removedSampleFavorites) {
		const cleanupEntries = [];
		if (removedSampleContacts) cleanupEntries.push({
			key: "contacts",
			value: healedContacts
		});
		if (removedSampleCalls) cleanupEntries.push({
			key: "calls",
			value: cleanedCalls
		});
		if (removedSampleScheduled) cleanupEntries.push({
			key: "scheduledCalls",
			value: cleanedScheduled
		});
		if (removedSampleFavorites) cleanupEntries.push({
			key: "favorites",
			value: cleanedFavorites
		});
		idbSetScopedBatch(uid, cleanupEntries);
	}
	return {
		snapshot: {
			calls: cleanedCalls,
			contacts: healedContacts,
			scheduledCalls: cleanedScheduled,
			favoritesArray: cleanedFavorites,
			dismissedMissedArray: Array.isArray(rawDismissed) ? rawDismissed : [],
			mutedAlertKeys: Array.isArray(rawMuted) ? rawMuted : [],
			tariffs: sanitizeTariffs({
				...DEFAULT_TARIFFS,
				...pick("tariffs", {}) || {}
			}),
			simLabels: sanitizeSimLabels({
				...DEFAULT_SIM_LABELS,
				...pick("simLabels", {}) || {}
			}),
			calendarPrefs: sanitizeCalendarPrefs({
				...DEFAULT_CALENDAR_PREFS,
				...pick("calendarPrefs", {}) || {}
			}),
			reminderPrefs: sanitizeReminderPrefs({
				...DEFAULT_REMINDER_PREFS,
				...pick("reminderPrefs", {}) || {}
			}),
			alertTypePrefs: sanitizeAlertTypePrefs(rawAlertTypePrefs),
			alertSnoozedDate: typeof rawAlertSnoozedDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rawAlertSnoozedDate) ? rawAlertSnoozedDate : null,
			readAlertKeys: Array.isArray(rawReadAlertKeys) ? Array.from(new Set(rawReadAlertKeys.filter((k) => typeof k === "string" && k.trim().length > 0))).slice(0, 600) : [],
			voiceBundles: sanitizeVoiceBundles(pick("voiceBundles", DEFAULT_VOICE_BUNDLES)),
			callLogSyncEnabled: Boolean(pick("callLogSyncEnabled", false)),
			includeHiddenCallNumbers: pick("includeHiddenCallNumbers", true) !== false,
			profileName: typeof rawProfile === "string" ? rawProfile : "",
			userPhone: typeof rawPhone === "string" && rawPhone !== PHOTO_CLEARED_SENTINEL && rawPhone.trim().length > 0 ? rawPhone.trim() : null,
			userPhoneExplicitlySet: rawPhone === PHOTO_CLEARED_SENTINEL || typeof rawPhone === "string" && rawPhone.trim().length > 0,
			userPhotoUrl: typeof rawPhoto === "string" && rawPhoto !== PHOTO_CLEARED_SENTINEL && rawPhoto.trim().length > 0 ? rawPhoto.trim() : null,
			userPhotoExplicitlySet: rawPhoto === PHOTO_CLEARED_SENTINEL || typeof rawPhoto === "string" && rawPhoto.trim().length > 0,
			userBio: typeof rawBio === "string" ? rawBio : "",
			profileUpdatedAt: typeof rawProfileUpdatedAt === "number" && Number.isFinite(rawProfileUpdatedAt) && rawProfileUpdatedAt > 0 ? Math.round(rawProfileUpdatedAt) : 0,
			notificationsEnabled: Boolean(pick("notifications", true)),
			pinHash: typeof rawPinHash === "string" ? rawPinHash : "",
			autoLockMinutes: sanitizeAutoLockMinutes(rawAutoLockMinutes),
			streaks: sanitizeStreaks(rawStreaks),
			badges: sanitizeBadges(rawBadges),
			pointsHistory: sanitizePointsHistory(rawPointsHistory),
			contactMilestones: sanitizeContactMilestones(rawContactMilestones),
			callsTabState: sanitizeCallsTabState(rawCallsTabState),
			wishTemplates: sanitizeWishTemplates(rawWishTemplates),
			sentWishes: sanitizeSentWishes(rawSentWishes),
			snoozedQuietUntil: sanitizeSnoozedQuietUntil(rawSnoozedQuietUntil),
			reconnectProgress: sanitizeReconnectProgress(rawReconnectProgress),
			expandedSettingsSections: sanitizeExpandedSettingsSections(rawExpandedSections)
		},
		pendingReg
	};
}
function CallsProvider({ children }) {
	const [calls, setCalls] = (0, import_react.useState)([]);
	const [contacts, setContacts] = (0, import_react.useState)({});
	const [scheduledCalls, setScheduledCalls] = (0, import_react.useState)([]);
	const [favoritesArray, setFavoritesArray] = (0, import_react.useState)([]);
	const [dismissedMissedArray, setDismissedMissedArray] = (0, import_react.useState)([]);
	const [mutedAlertKeys, setMutedAlertKeys] = (0, import_react.useState)([]);
	const [tariffs, setTariffsState] = (0, import_react.useState)({ ...DEFAULT_TARIFFS });
	const [simLabels, setSimLabelsState] = (0, import_react.useState)({ ...DEFAULT_SIM_LABELS });
	const [calendarPrefs, setCalendarPrefsState] = (0, import_react.useState)({ ...DEFAULT_CALENDAR_PREFS });
	const [uiLang, setUiLangState] = (0, import_react.useState)(() => loadUiLang());
	const [reminderPrefs, setReminderPrefsState] = (0, import_react.useState)({ ...DEFAULT_REMINDER_PREFS });
	const [alertTypePrefs, setAlertTypePrefsState] = (0, import_react.useState)({ ...DEFAULT_ALERT_TYPE_PREFS });
	const [alertSnoozedDate, setAlertSnoozedDate] = (0, import_react.useState)(null);
	const [readAlertKeys, setReadAlertKeys] = (0, import_react.useState)([]);
	const [todayEat, setTodayEat] = (0, import_react.useState)(() => toEatDateString());
	const [seenMetaReady, setSeenMetaReady] = (0, import_react.useState)(false);
	const [guideSeen, setGuideSeen] = (0, import_react.useState)(false);
	const [whatsNewSeenVersion, setWhatsNewSeenVersion] = (0, import_react.useState)(null);
	const [voiceBundles, setVoiceBundlesState] = (0, import_react.useState)(() => sanitizeVoiceBundles(DEFAULT_VOICE_BUNDLES));
	const [streaks, setStreaksState] = (0, import_react.useState)({ ...DEFAULT_STREAKS });
	const [badges, setBadgesState] = (0, import_react.useState)([]);
	const [pointsHistory, setPointsHistoryState] = (0, import_react.useState)([]);
	const [contactMilestones, setContactMilestonesState] = (0, import_react.useState)([]);
	const [callsTabState, setCallsTabState] = (0, import_react.useState)({ ...DEFAULT_CALLS_TAB_STATE });
	const [wishTemplates, setWishTemplatesState] = (0, import_react.useState)({});
	const [sentWishes, setSentWishesState] = (0, import_react.useState)([]);
	const [snoozedQuietUntil, setSnoozedQuietUntilState] = (0, import_react.useState)({});
	const [reconnectProgress, setReconnectProgressState] = (0, import_react.useState)(() => ({
		...DEFAULT_RECONNECT_PROGRESS,
		weekKey: getEatWeekKey()
	}));
	const [expandedSettingsSections, setExpandedSettingsSectionsState] = (0, import_react.useState)(() => [...DEFAULT_SETTINGS_SECTIONS]);
	const [wishComposerRequest, setWishComposerRequest] = (0, import_react.useState)(null);
	const notifiedLongGapIdsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const [sessionNewCallIdsList, setSessionNewCallIdsList] = (0, import_react.useState)([]);
	const prevCallsTabOpenedAtRef = (0, import_react.useRef)(0);
	const callsTabActiveRef = (0, import_react.useRef)(true);
	const [systemIsDark, setSystemIsDark] = (0, import_react.useState)(() => {
		if (typeof window === "undefined" || !window.matchMedia) return false;
		return window.matchMedia("(prefers-color-scheme: dark)").matches;
	});
	const [themePreference, setThemePreferenceState] = (0, import_react.useState)(() => {
		removeStorageKey(LEGACY_THEME_KEY);
		removeStorageKey(LEGACY_PREFERRED_DARK_THEME_KEY);
		const saved = readJson(THEME_KEY, null);
		if (saved === "light") return "light";
		if (saved === "dark" || saved === "dark-gray") return "dark-gray";
		if (saved === "system") return "system";
		return "system";
	});
	const [fontSizeScale, setFontSizeScaleState] = (0, import_react.useState)(() => {
		applyOneTimeDefaultsMigration();
		try {
			const saved = localStorage.getItem(FONT_SCALE_KEY);
			if (saved === "large" || saved === "xlarge" || saved === "default") return saved;
		} catch {}
		return "large";
	});
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined" || !window.matchMedia) return;
		const mql = window.matchMedia("(prefers-color-scheme: dark)");
		const handleChange = (e) => {
			const nextSystemDark = e ? e.matches : mql.matches;
			setSystemIsDark(nextSystemDark);
			if (themePreferenceRef.current === "system") stateRef.current = {
				...stateRef.current,
				theme: nextSystemDark ? "dark-gray" : "light"
			};
		};
		const handleVisibilityOrFocus = () => {
			if (typeof document === "undefined" || document.visibilityState === "visible") handleChange();
		};
		handleChange();
		window.addEventListener("focus", handleVisibilityOrFocus);
		document.addEventListener("visibilitychange", handleVisibilityOrFocus);
		if (typeof mql.addEventListener === "function") {
			mql.addEventListener("change", handleChange);
			return () => {
				mql.removeEventListener("change", handleChange);
				window.removeEventListener("focus", handleVisibilityOrFocus);
				document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
			};
		}
		mql.addListener(handleChange);
		return () => {
			mql.removeListener(handleChange);
			window.removeEventListener("focus", handleVisibilityOrFocus);
			document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		root.dataset.fontScale = fontSizeScale;
		root.style.fontSize = fontSizeScale === "xlarge" ? "19px" : fontSizeScale === "large" ? "17.5px" : "16px";
		try {
			localStorage.setItem(FONT_SCALE_KEY, fontSizeScale);
		} catch {}
	}, [fontSizeScale]);
	const setFontSizeScale = (0, import_react.useCallback)((scale) => {
		triggerHaptic("tap");
		setFontSizeScaleState(scale);
	}, []);
	const [fontFamily, setFontFamilyState] = (0, import_react.useState)(() => {
		applyOneTimeDefaultsMigration();
		try {
			const saved = (localStorage.getItem(FONT_FAMILY_KEY) || "").replace(/^"|"$/g, "");
			if (saved === "jakarta" || saved === "outfit" || saved === "manrope" || saved === "space" || saved === "dm") return saved;
		} catch {}
		return "outfit";
	});
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		root.dataset.fontFamily = fontFamily;
		try {
			localStorage.setItem(FONT_FAMILY_KEY, fontFamily);
		} catch {}
	}, [fontFamily]);
	const setFontFamily = (0, import_react.useCallback)((family) => {
		triggerHaptic("tap");
		setFontFamilyState(family);
	}, []);
	const [dateHeaderStyle, setDateHeaderStyleState] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem(DATE_HEADER_STYLE_KEY);
			if (saved === "calls-strip" || saved === "sub-bar" || saved === "header" || saved === "hidden") return saved;
		} catch {}
		return "calls-strip";
	});
	const setDateHeaderStyle = (0, import_react.useCallback)((style) => {
		triggerHaptic("tap");
		setDateHeaderStyleState(style);
		try {
			localStorage.setItem(DATE_HEADER_STYLE_KEY, style);
		} catch {}
	}, []);
	const [quickActionsStyle, setQuickActionsStyleState] = (0, import_react.useState)(() => {
		applyOneTimeDefaultsMigration();
		try {
			const saved = localStorage.getItem(QUICK_ACTIONS_STYLE_KEY);
			if (saved === "sheet" || saved === "morph" || saved === "top-strip" || saved === "speed-dial") return saved;
		} catch {}
		return "speed-dial";
	});
	const setQuickActionsStyle = (0, import_react.useCallback)((style) => {
		triggerHaptic("tap");
		setQuickActionsStyleState(style);
		try {
			localStorage.setItem(QUICK_ACTIONS_STYLE_KEY, style);
		} catch {}
	}, []);
	const [savedContactsLayout, setSavedContactsLayoutState] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem(SAVED_CONTACTS_LAYOUT_KEY);
			if (saved === "compact" || saved === "labeled") return saved;
		} catch {}
		return "compact";
	});
	const setSavedContactsLayout = (0, import_react.useCallback)((layout) => {
		triggerHaptic("tap");
		setSavedContactsLayoutState(layout);
		try {
			localStorage.setItem(SAVED_CONTACTS_LAYOUT_KEY, layout);
		} catch {}
	}, []);
	const [customTags, setCustomTags] = (0, import_react.useState)(() => readJson(CUSTOM_TAGS_KEY, []).filter((item) => typeof item === "string" && item.trim().length > 0));
	const addCustomTag = (0, import_react.useCallback)((rawTag) => {
		const clean = clampStr(rawTag, 48);
		if (!clean) return "";
		setCustomTags((prev) => {
			const next = mergeTagOptions(prev, [clean]);
			writeJson(CUSTOM_TAGS_KEY, next);
			return next;
		});
		return clean;
	}, []);
	const availableTags = (0, import_react.useMemo)(() => mergeTagOptions(DEFAULT_RELATIONSHIP_TAGS, customTags, Object.values(contacts).map((c) => c.tag), calls.map((c) => c.tag)), [
		calls,
		contacts,
		customTags
	]);
	const theme = (0, import_react.useMemo)(() => {
		if (themePreference === "system") return systemIsDark ? "dark-gray" : "light";
		return themePreference;
	}, [themePreference, systemIsDark]);
	const themePreferenceRef = (0, import_react.useRef)(themePreference);
	const lastLocalThemeChangeAtRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		themePreferenceRef.current = themePreference;
	}, [themePreference]);
	const [profileName, setProfileNameState] = (0, import_react.useState)("");
	const [userPhotoUrl, setUserPhotoUrlState] = (0, import_react.useState)(null);
	const [userBio, setUserBioState] = (0, import_react.useState)("");
	const lastLocalProfileChangeAtRef = (0, import_react.useRef)(0);
	const localProfileUpdatedAtRef = (0, import_react.useRef)(0);
	const [notificationsEnabled, setNotificationsEnabledState] = (0, import_react.useState)(true);
	const [callLogSyncEnabled, setCallLogSyncEnabledState] = (0, import_react.useState)(false);
	const [includeHiddenCallNumbers, setIncludeHiddenCallNumbersState] = (0, import_react.useState)(true);
	const [deviceCallLogStats, setDeviceCallLogStats] = (0, import_react.useState)(null);
	const [callLogCloudSyncing, setCallLogCloudSyncing] = (0, import_react.useState)(false);
	const [callLogCloudSyncProgress, setCallLogCloudSyncProgress] = (0, import_react.useState)(null);
	const [lastCallLogCloudSyncAt, setLastCallLogCloudSyncAt] = (0, import_react.useState)(null);
	const lastPushedCallsFingerprintRef = (0, import_react.useRef)("");
	const callLogCloudSyncingRef = (0, import_react.useRef)(false);
	const [notificationPermission, setNotificationPermission] = (0, import_react.useState)("prompt");
	const [nativeAlarmReliability, setNativeAlarmReliability] = (0, import_react.useState)(() => ({
		ready: false,
		notifications: "unsupported",
		exactAlarm: isNativeCapacitor() ? "denied" : "granted",
		batteryOptimizationIgnored: !isNativeCapacitor(),
		oemFamily: isNativeCapacitor() ? "Android" : "Web",
		isAggressiveOem: false
	}));
	const [pinHash, setPinHash] = (0, import_react.useState)("");
	const pinHashRef = (0, import_react.useRef)("");
	pinHashRef.current = pinHash;
	const [autoLockMinutes, setAutoLockMinutesState] = (0, import_react.useState)(DEFAULT_AUTO_LOCK_MINUTES);
	const autoLockMinutesRef = (0, import_react.useRef)(DEFAULT_AUTO_LOCK_MINUTES);
	autoLockMinutesRef.current = autoLockMinutes;
	const [isLocked, setIsLocked] = (0, import_react.useState)(false);
	const isLockedRef = (0, import_react.useRef)(false);
	isLockedRef.current = isLocked;
	const internalNativeDialogDepthRef = (0, import_react.useRef)(0);
	const lastInternalDialogClosedAtRef = (0, import_react.useRef)(0);
	const backgroundedAtRef = (0, import_react.useRef)(null);
	const lastActivityAtRef = (0, import_react.useRef)(Date.now());
	const skipInitialLockOnFreshSignInRef = (0, import_react.useRef)(false);
	const [pinLockoutUntil, setPinLockoutUntil] = (0, import_react.useState)(0);
	const [biometricStatus, setBiometricStatus] = (0, import_react.useState)(null);
	const biometricStatusRef = (0, import_react.useRef)(null);
	biometricStatusRef.current = biometricStatus;
	const lastPasswordCredRef = (0, import_react.useRef)(null);
	const [popNotifications, setPopNotifications] = (0, import_react.useState)([]);
	const [pendingAdminChatThreadUid, setPendingAdminChatThreadUid] = (0, import_react.useState)(null);
	const [notificationActionTarget, setNotificationActionTarget] = (0, import_react.useState)(null);
	const nativeScheduledSigRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const clearNotificationActionTarget = (0, import_react.useCallback)(() => {
		setNotificationActionTarget(null);
	}, []);
	const [cachedSession, setCachedSessionState] = (0, import_react.useState)(() => readCachedSessionMeta());
	const cachedSessionRef = (0, import_react.useRef)(cachedSession);
	cachedSessionRef.current = cachedSession;
	const setCachedSession = (0, import_react.useCallback)((meta) => {
		cachedSessionRef.current = meta;
		setCachedSessionState(meta);
		writeCachedSessionMeta(meta);
	}, []);
	const preHydratedRef = (0, import_react.useRef)(null);
	const [authUser, setAuthUser] = (0, import_react.useState)(null);
	const [authLoading, setAuthLoading] = (0, import_react.useState)(() => {
		try {
			return typeof localStorage !== "undefined" && (localStorage.getItem(SESSION_HINT_KEY) === "1" || readCachedSessionMeta() !== null);
		} catch {
			return false;
		}
	});
	const skipOfflineBootWait = (0, import_react.useCallback)(() => {
		const cached = cachedSessionRef.current;
		if (cached?.emailVerified && hydratedUidRef.current !== cached.uid) return;
		setAuthLoading(false);
		if (cached?.emailVerified && hydratedUidRef.current === cached.uid) setSyncStatus("offline");
	}, []);
	const getActiveVerifiedUid = (0, import_react.useCallback)(() => {
		const user = auth.currentUser;
		if (user?.emailVerified) return user.uid;
		const cached = cachedSessionRef.current;
		if (cached?.emailVerified && hydratedUidRef.current === cached.uid) return cached.uid;
		return null;
	}, []);
	const [isGuest, setIsGuest] = (0, import_react.useState)(false);
	const isGuestRef = (0, import_react.useRef)(false);
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(false);
	const isAdminRef = (0, import_react.useRef)(false);
	const [serverClockOffsetMs, setServerClockOffsetMs] = (0, import_react.useState)(0);
	const lastClockCalibratedAtRef = (0, import_react.useRef)(0);
	const [verifyRefreshKey, setVerifyRefreshKey] = (0, import_react.useState)(0);
	const [userPhone, setUserPhone] = (0, import_react.useState)(null);
	const accountMetaRef = (0, import_react.useRef)({
		phone: null,
		bio: null,
		photoURL: null,
		photoExplicitlySet: false,
		termsAccepted: null,
		termsAcceptedAt: null
	});
	const userDocDiagRef = (0, import_react.useRef)({
		exists: false,
		hasUid: false,
		uidMatches: false,
		emailMatches: false,
		existingKeys: [],
		hasLegacyKeys: false
	});
	const [authPromptMode, setAuthPromptMode] = (0, import_react.useState)("closed");
	const [authPromptReason, setAuthPromptReason] = (0, import_react.useState)(null);
	const [hydratedUid, setHydratedUid] = (0, import_react.useState)(null);
	const hydratedUidRef = (0, import_react.useRef)(null);
	const workspaceReadyRef = (0, import_react.useRef)(null);
	const dailyAlertCacheRef = (0, import_react.useRef)(null);
	const nativeDailyDeliveredRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const nativeHolidaySigRef = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const [syncStatus, setSyncStatus] = (0, import_react.useState)("signed-out");
	const [lastSyncedAt, setLastSyncedAt] = (0, import_react.useState)(null);
	const [noticeState, setNoticeState] = (0, import_react.useState)(null);
	const notice = noticeState?.text ?? null;
	(0, import_react.useEffect)(() => {
		isGuestRef.current = isGuest;
	}, [isGuest]);
	(0, import_react.useEffect)(() => {
		isAdminRef.current = isAdmin;
	}, [isAdmin]);
	const stateRef = (0, import_react.useRef)({
		calls,
		contacts,
		scheduledCalls,
		favoritesArray,
		dismissedMissedArray,
		mutedAlertKeys,
		tariffs,
		simLabels,
		calendarPrefs,
		reminderPrefs,
		alertTypePrefs,
		alertSnoozedDate,
		readAlertKeys,
		voiceBundles,
		callLogSyncEnabled,
		includeHiddenCallNumbers,
		theme,
		profileName,
		userPhotoUrl,
		userBio,
		notificationsEnabled,
		streaks,
		badges,
		pointsHistory,
		contactMilestones,
		callsTabState,
		wishTemplates,
		sentWishes,
		snoozedQuietUntil,
		reconnectProgress,
		expandedSettingsSections
	});
	(0, import_react.useEffect)(() => {
		stateRef.current = {
			calls,
			contacts,
			scheduledCalls,
			favoritesArray,
			dismissedMissedArray,
			mutedAlertKeys,
			tariffs,
			simLabels,
			calendarPrefs,
			reminderPrefs,
			alertTypePrefs,
			alertSnoozedDate,
			readAlertKeys,
			voiceBundles,
			callLogSyncEnabled,
			includeHiddenCallNumbers,
			theme,
			profileName,
			userPhotoUrl,
			userBio,
			notificationsEnabled,
			streaks,
			badges,
			pointsHistory,
			contactMilestones,
			callsTabState,
			wishTemplates,
			sentWishes,
			snoozedQuietUntil,
			reconnectProgress,
			expandedSettingsSections
		};
	}, [
		calls,
		contacts,
		scheduledCalls,
		favoritesArray,
		dismissedMissedArray,
		mutedAlertKeys,
		tariffs,
		simLabels,
		calendarPrefs,
		reminderPrefs,
		alertTypePrefs,
		alertSnoozedDate,
		readAlertKeys,
		voiceBundles,
		callLogSyncEnabled,
		includeHiddenCallNumbers,
		theme,
		profileName,
		userPhotoUrl,
		userBio,
		notificationsEnabled,
		streaks,
		badges,
		pointsHistory,
		contactMilestones,
		callsTabState,
		wishTemplates,
		sentWishes,
		snoozedQuietUntil,
		reconnectProgress,
		expandedSettingsSections
	]);
	(0, import_react.useEffect)(() => {
		const isDark = theme === "dark-gray";
		const root = document.documentElement;
		root.classList.toggle("dark", isDark);
		root.classList.toggle("dark-gray", isDark);
		root.style.colorScheme = isDark ? "dark" : "light";
		const activeColor = isDark ? "#111214" : "#FFFFFF";
		syncNativeStatusBar(isDark, activeColor);
		const metas = document.querySelectorAll("meta[name=\"theme-color\"]");
		if (themePreference === "system") {
			metas.forEach((meta) => {
				const media = meta.getAttribute("media") || "";
				if (media.includes("light")) meta.setAttribute("content", "#FFFFFF");
				else if (media.includes("dark")) meta.setAttribute("content", "#111214");
				else meta.setAttribute("content", activeColor);
			});
			writeJson(THEME_KEY, "system");
		} else {
			metas.forEach((meta) => {
				meta.setAttribute("content", activeColor);
			});
			writeJson(THEME_KEY, themePreference);
		}
		let cancelled = false;
		let cleanupResume = null;
		if (isNativeCapacitor()) subscribeNativeAppResume(() => {
			syncNativeStatusBar(isDark, activeColor);
		}).then((unsub) => {
			if (cancelled) unsub();
			else cleanupResume = unsub;
		});
		return () => {
			cancelled = true;
			cleanupResume?.();
		};
	}, [theme, themePreference]);
	const applySnapshotToState = (0, import_react.useCallback)((snap) => {
		setCalls(snap.calls);
		setContacts(snap.contacts);
		setScheduledCalls(snap.scheduledCalls);
		setFavoritesArray(snap.favoritesArray);
		setDismissedMissedArray(snap.dismissedMissedArray);
		setMutedAlertKeys(snap.mutedAlertKeys);
		setTariffsState(snap.tariffs);
		setSimLabelsState(snap.simLabels);
		setCalendarPrefsState(snap.calendarPrefs);
		setReminderPrefsState(snap.reminderPrefs);
		setAlertTypePrefsState(snap.alertTypePrefs);
		setAlertSnoozedDate(snap.alertSnoozedDate);
		setReadAlertKeys(snap.readAlertKeys);
		setVoiceBundlesState(snap.voiceBundles);
		setCallLogSyncEnabledState(snap.callLogSyncEnabled);
		setIncludeHiddenCallNumbersState(snap.includeHiddenCallNumbers);
		setProfileNameState(snap.profileName);
		setUserPhotoUrlState(snap.userPhotoUrl);
		setUserBioState(snap.userBio);
		setNotificationsEnabledState(snap.notificationsEnabled);
		setPinHash(snap.pinHash);
		setAutoLockMinutesState(snap.autoLockMinutes);
		setIsLocked(Boolean(snap.pinHash));
		setStreaksState(snap.streaks);
		setBadgesState(snap.badges);
		setPointsHistoryState(snap.pointsHistory);
		setContactMilestonesState(snap.contactMilestones);
		setCallsTabState(snap.callsTabState);
		setWishTemplatesState(snap.wishTemplates);
		setSentWishesState(snap.sentWishes);
		setSnoozedQuietUntilState(snap.snoozedQuietUntil);
		setReconnectProgressState(snap.reconnectProgress);
		setExpandedSettingsSectionsState(snap.expandedSettingsSections);
		prevCallsTabOpenedAtRef.current = snap.callsTabState.lastOpenedAt;
		setSessionNewCallIdsList(snap.callsTabState.unseenCallIds);
		stateRef.current = {
			calls: snap.calls,
			contacts: snap.contacts,
			scheduledCalls: snap.scheduledCalls,
			favoritesArray: snap.favoritesArray,
			dismissedMissedArray: snap.dismissedMissedArray,
			mutedAlertKeys: snap.mutedAlertKeys,
			tariffs: snap.tariffs,
			simLabels: snap.simLabels,
			calendarPrefs: snap.calendarPrefs,
			reminderPrefs: snap.reminderPrefs,
			alertTypePrefs: snap.alertTypePrefs,
			alertSnoozedDate: snap.alertSnoozedDate,
			readAlertKeys: snap.readAlertKeys,
			voiceBundles: snap.voiceBundles,
			callLogSyncEnabled: snap.callLogSyncEnabled,
			includeHiddenCallNumbers: snap.includeHiddenCallNumbers,
			theme: stateRef.current.theme,
			profileName: snap.profileName,
			userPhotoUrl: snap.userPhotoUrl,
			userBio: snap.userBio,
			notificationsEnabled: snap.notificationsEnabled,
			streaks: snap.streaks,
			badges: snap.badges,
			pointsHistory: snap.pointsHistory,
			contactMilestones: snap.contactMilestones,
			callsTabState: snap.callsTabState,
			wishTemplates: snap.wishTemplates,
			sentWishes: snap.sentWishes,
			snoozedQuietUntil: snap.snoozedQuietUntil,
			reconnectProgress: snap.reconnectProgress,
			expandedSettingsSections: snap.expandedSettingsSections
		};
	}, []);
	const canPersistScoped = (uid) => Boolean(uid && hydratedUidRef.current === uid && (auth.currentUser?.uid === uid || cachedSessionRef.current?.uid === uid && cachedSessionRef.current.emailVerified));
	(0, import_react.useEffect)(() => {
		if (!canPersistScoped(hydratedUid)) return;
		const uid = hydratedUid;
		const timer = window.setTimeout(() => {
			if (canPersistScoped(uid)) idbSetScoped(uid, "calls", calls);
		}, 180);
		return () => window.clearTimeout(timer);
	}, [calls, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (!canPersistScoped(hydratedUid)) return;
		const uid = hydratedUid;
		const timer = window.setTimeout(() => {
			if (canPersistScoped(uid)) idbSetScoped(uid, "contacts", contacts);
		}, 180);
		return () => window.clearTimeout(timer);
	}, [contacts, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "scheduledCalls", scheduledCalls);
	}, [scheduledCalls, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "favorites", favoritesArray);
	}, [favoritesArray, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "dismissedMissed", dismissedMissedArray);
	}, [dismissedMissedArray, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "mutedAlerts", mutedAlertKeys);
	}, [mutedAlertKeys, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "tariffs", tariffs);
	}, [tariffs, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "simLabels", simLabels);
	}, [simLabels, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "calendarPrefs", calendarPrefs);
	}, [calendarPrefs, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "reminderPrefs", reminderPrefs);
	}, [reminderPrefs, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "voiceBundles", voiceBundles);
	}, [voiceBundles, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "callLogSyncEnabled", callLogSyncEnabled);
	}, [callLogSyncEnabled, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "includeHiddenCallNumbers", includeHiddenCallNumbers);
	}, [includeHiddenCallNumbers, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "profile", profileName);
	}, [profileName, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) {
			const valueToStore = userPhotoUrl && userPhotoUrl.trim().length > 0 ? userPhotoUrl.trim() : accountMetaRef.current.photoExplicitlySet ? PHOTO_CLEARED_SENTINEL : null;
			if (valueToStore !== null) idbSetScoped(hydratedUid, "photoUrl", valueToStore);
		}
	}, [userPhotoUrl, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "userBio", userBio);
	}, [userBio, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "notifications", notificationsEnabled);
	}, [notificationsEnabled, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "streaks", streaks);
	}, [streaks, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "badges", badges);
	}, [badges, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "pointsHistory", pointsHistory);
	}, [pointsHistory, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "contactMilestones", contactMilestones);
	}, [contactMilestones, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "callsTabState", callsTabState);
	}, [callsTabState, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "alertTypePrefs", alertTypePrefs);
	}, [alertTypePrefs, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "alertSnoozedDate", alertSnoozedDate);
	}, [alertSnoozedDate, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "readAlertKeys", readAlertKeys);
	}, [readAlertKeys, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "wishTemplates", wishTemplates);
	}, [wishTemplates, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "sentWishes", sentWishes);
	}, [sentWishes, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "snoozedQuietUntil", snoozedQuietUntil);
	}, [snoozedQuietUntil, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "reconnectProgress", reconnectProgress);
	}, [reconnectProgress, hydratedUid]);
	(0, import_react.useEffect)(() => {
		if (canPersistScoped(hydratedUid)) idbSetScoped(hydratedUid, "expandedSettingsSections", expandedSettingsSections);
	}, [expandedSettingsSections, hydratedUid]);
	(0, import_react.useEffect)(() => {
		const syncToday = () => setTodayEat(toEatDateString());
		syncToday();
		const intervalId = window.setInterval(syncToday, 6e4);
		const onVisible = () => {
			if (document.visibilityState === "visible") syncToday();
		};
		document.addEventListener("visibilitychange", onVisible);
		return () => {
			window.clearInterval(intervalId);
			document.removeEventListener("visibilitychange", onVisible);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		const hydrateSeenMeta = async () => {
			try {
				const stored = await idbGetScoped(DEVICE_META_SCOPE, "appSeenMeta");
				let legacyGuide = false;
				let legacyWhatsNew = null;
				try {
					legacyGuide = localStorage.getItem(GUIDE_SEEN_KEY) === "1";
					const v = localStorage.getItem(WHATS_NEW_SEEN_KEY);
					if (v && v.trim()) legacyWhatsNew = v.trim();
				} catch {}
				const resolved = {
					guideSeen: Boolean(stored?.guideSeen || legacyGuide),
					whatsNewVersion: stored?.whatsNewVersion || legacyWhatsNew || null
				};
				if (!stored || stored.guideSeen !== resolved.guideSeen || stored.whatsNewVersion !== resolved.whatsNewVersion) await idbSetScoped(DEVICE_META_SCOPE, "appSeenMeta", resolved);
				if (legacyGuide) removeStorageKey(GUIDE_SEEN_KEY);
				if (legacyWhatsNew) removeStorageKey(WHATS_NEW_SEEN_KEY);
				if (!cancelled) {
					setGuideSeen(resolved.guideSeen);
					setWhatsNewSeenVersion(resolved.whatsNewVersion);
					setSeenMetaReady(true);
				}
			} catch {
				if (!cancelled) setSeenMetaReady(true);
			}
		};
		hydrateSeenMeta();
		return () => {
			cancelled = true;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!noticeState) return;
		const timer = setTimeout(() => setNoticeState(null), 3e3);
		return () => clearTimeout(timer);
	}, [noticeState]);
	const showNotice = (0, import_react.useCallback)((msg, haptic = "tap") => {
		if (haptic !== false) triggerHaptic(haptic);
		setNoticeState({
			text: msg,
			id: Date.now() + Math.random()
		});
	}, []);
	const registryActiveTotalsRef = (0, import_react.useRef)(null);
	const pendingActiveSecRef = (0, import_react.useRef)(0);
	const lastPresencePingAtRef = (0, import_react.useRef)(0);
	const presenceFlushInFlightRef = (0, import_react.useRef)(false);
	const syncRegistryInFlightRef = (0, import_react.useRef)(null);
	const clientPlatform = isNativeCapacitor() ? "android" : "web";
	const clientAppVersion = clampStr(APP_VERSION_NAME, 24);
	const calibrateServerClockOffset = (0, import_react.useCallback)(async (regRef, writeStartMs, writeEndMs) => {
		if (!isAdminRef.current) return;
		const now = Date.now();
		if (now - lastClockCalibratedAtRef.current < 12e4) return;
		lastClockCalibratedAtRef.current = now;
		try {
			const rawTs = (await getDocFromServer(regRef)).data()?.lastActiveAt;
			const serverMs = rawTs instanceof Timestamp ? rawTs.toMillis() : rawTs && typeof rawTs.toMillis === "function" ? rawTs.toMillis() : null;
			if (typeof serverMs === "number" && Number.isFinite(serverMs)) {
				const rawOffset = serverMs - Math.round((writeStartMs + writeEndMs) / 2);
				setServerClockOffsetMs(Math.abs(rawOffset) >= 15e3 ? rawOffset : 0);
			}
		} catch {}
	}, []);
	const syncUserRegistry = (0, import_react.useCallback)(async (user, preferredDisplayName, phoneOverride, photoOverride, bioOverride) => {
		if (syncRegistryInFlightRef.current?.uid === user.uid) return syncRegistryInFlightRef.current.promise;
		const run = (async () => {
			const regRef = doc(db, "userRegistry", user.uid);
			const displayName = clampStr(preferredDisplayName || user.displayName || "", 120);
			const email = clampStr(user.email || "", 254);
			const resolvedPhotoRaw = photoOverride !== void 0 ? photoOverride : accountMetaRef.current.photoExplicitlySet ? accountMetaRef.current.photoURL : accountMetaRef.current.photoURL ?? user.photoURL ?? null;
			const photoURL = resolvedPhotoRaw ? clampStr(resolvedPhotoRaw, 500) : null;
			const authProvider = detectAuthProvider(user);
			const cleanPhone = phoneOverride !== void 0 ? phoneOverride ? clampStr(phoneOverride.trim(), 40) : null : accountMetaRef.current.phone;
			const cleanBio = bioOverride !== void 0 ? bioOverride ? clampStr(bioOverride.trim(), 160) : null : accountMetaRef.current.bio;
			const todayEat = toEatDateString();
			const updateExistingRegistryDoc = async (existingData) => {
				const existingPhone = typeof existingData.phone === "string" && existingData.phone.trim() ? clampStr(existingData.phone.trim(), 40) : null;
				const existingBio = typeof existingData.bio === "string" && existingData.bio.trim() ? clampStr(existingData.bio.trim(), 160) : null;
				const prevTodaySec = (typeof existingData.activeDateEat === "string" ? existingData.activeDateEat : todayEat) === todayEat && typeof existingData.todayActiveSeconds === "number" && Number.isFinite(existingData.todayActiveSeconds) ? Math.max(0, Math.min(86400, Math.round(existingData.todayActiveSeconds))) : 0;
				const prevTotalSec = typeof existingData.totalActiveSeconds === "number" && Number.isFinite(existingData.totalActiveSeconds) ? Math.max(0, Math.min(31536e4, Math.round(existingData.totalActiveSeconds))) : 0;
				const writeStartMs = Date.now();
				const updatePayload = {
					displayName,
					email,
					phone: phoneOverride !== void 0 ? cleanPhone : cleanPhone ?? existingPhone ?? null,
					bio: bioOverride !== void 0 ? cleanBio : cleanBio ?? existingBio ?? null,
					authProvider,
					photoURL,
					lastActiveAt: serverTimestamp(),
					todayActiveSeconds: prevTodaySec,
					totalActiveSeconds: prevTotalSec,
					activeDateEat: todayEat,
					appVersion: clientAppVersion,
					platform: clientPlatform
				};
				try {
					await updateDoc(regRef, updatePayload);
				} catch (regUpdateErr) {
					if (regUpdateErr?.code === "permission-denied") {
						const { bio: _omitBio, ...compatUpdatePayload } = updatePayload;
						await updateDoc(regRef, compatUpdatePayload);
					} else throw regUpdateErr;
				}
				const writeEndMs = Date.now();
				registryActiveTotalsRef.current = {
					uid: user.uid,
					dateEat: todayEat,
					todaySec: prevTodaySec,
					totalSec: prevTotalSec
				};
				lastPresencePingAtRef.current = writeEndMs;
				calibrateServerClockOffset(regRef, writeStartMs, writeEndMs);
			};
			try {
				const regSnap = await getDocFromServer(regRef).catch(() => getDoc(regRef));
				if (!regSnap.exists()) try {
					const writeStartMs = Date.now();
					const createPayload = {
						uid: user.uid,
						displayName,
						email,
						phone: cleanPhone ?? null,
						bio: cleanBio ?? null,
						authProvider,
						photoURL,
						registeredAt: serverTimestamp(),
						lastActiveAt: serverTimestamp(),
						todayActiveSeconds: 0,
						totalActiveSeconds: 0,
						activeDateEat: todayEat,
						appVersion: clientAppVersion,
						platform: clientPlatform
					};
					try {
						await setDoc(regRef, createPayload);
					} catch (regCreateErr) {
						if (regCreateErr?.code === "permission-denied") {
							const { bio: _omitBio, ...compatCreatePayload } = createPayload;
							await setDoc(regRef, compatCreatePayload);
						} else throw regCreateErr;
					}
					const writeEndMs = Date.now();
					registryActiveTotalsRef.current = {
						uid: user.uid,
						dateEat: todayEat,
						todaySec: 0,
						totalSec: 0
					};
					lastPresencePingAtRef.current = writeEndMs;
					calibrateServerClockOffset(regRef, writeStartMs, writeEndMs);
				} catch (createErr) {
					const serverRetrySnap = await getDocFromServer(regRef).catch(() => null);
					if (serverRetrySnap?.exists()) await updateExistingRegistryDoc(serverRetrySnap.data());
					else throw createErr;
				}
				else await updateExistingRegistryDoc(regSnap.data());
			} catch (error) {
				if (isFirestoreOfflineError(error)) return;
				console.warn("userRegistry sync failed:", error);
				handleFirestoreError(error, OperationType.WRITE, `userRegistry/${user.uid}`);
			}
		})();
		syncRegistryInFlightRef.current = {
			uid: user.uid,
			promise: run
		};
		try {
			await run;
		} finally {
			if (syncRegistryInFlightRef.current?.promise === run) syncRegistryInFlightRef.current = null;
		}
	}, [
		calibrateServerClockOffset,
		clientAppVersion,
		clientPlatform
	]);
	const flushUserPresence = (0, import_react.useCallback)(async (user, deltaSeconds = 0) => {
		const cleanDelta = Math.max(0, Math.min(300, Math.round(deltaSeconds)));
		if (cleanDelta > 0) pendingActiveSecRef.current = Math.min(86400, pendingActiveSecRef.current + cleanDelta);
		if (!user || !user.emailVerified) return;
		if (typeof navigator !== "undefined" && navigator.onLine === false) return;
		if (presenceFlushInFlightRef.current) return;
		presenceFlushInFlightRef.current = true;
		const regRef = doc(db, "userRegistry", user.uid);
		try {
			const todayEat = toEatDateString();
			if (registryActiveTotalsRef.current?.uid !== user.uid) {
				const snap = await getDocFromServer(regRef).catch(() => getDoc(regRef));
				if (!snap.exists()) {
					await syncUserRegistry(user, stateRef.current.profileName || user.displayName || "");
					return;
				}
				const raw = snap.data();
				const prevTodaySec = (typeof raw.activeDateEat === "string" ? raw.activeDateEat : todayEat) === todayEat && typeof raw.todayActiveSeconds === "number" && Number.isFinite(raw.todayActiveSeconds) ? Math.max(0, Math.min(86400, Math.round(raw.todayActiveSeconds))) : 0;
				const prevTotalSec = typeof raw.totalActiveSeconds === "number" && Number.isFinite(raw.totalActiveSeconds) ? Math.max(0, Math.min(31536e4, Math.round(raw.totalActiveSeconds))) : 0;
				registryActiveTotalsRef.current = {
					uid: user.uid,
					dateEat: todayEat,
					todaySec: prevTodaySec,
					totalSec: prevTotalSec
				};
			}
			const base = registryActiveTotalsRef.current;
			const deltaToSend = Math.min(86400, pendingActiveSecRef.current);
			const baseToday = base.dateEat === todayEat ? base.todaySec : 0;
			const nextTodaySec = Math.min(86400, baseToday + deltaToSend);
			const nextTotalSec = Math.min(31536e4, base.totalSec + deltaToSend);
			const writeStartMs = Date.now();
			await updateDoc(regRef, {
				lastActiveAt: serverTimestamp(),
				todayActiveSeconds: nextTodaySec,
				totalActiveSeconds: nextTotalSec,
				activeDateEat: todayEat,
				appVersion: clientAppVersion,
				platform: clientPlatform
			});
			const writeEndMs = Date.now();
			pendingActiveSecRef.current = Math.max(0, pendingActiveSecRef.current - deltaToSend);
			registryActiveTotalsRef.current = {
				uid: user.uid,
				dateEat: todayEat,
				todaySec: nextTodaySec,
				totalSec: nextTotalSec
			};
			lastPresencePingAtRef.current = writeEndMs;
			calibrateServerClockOffset(regRef, writeStartMs, writeEndMs);
		} catch (error) {
			if ((error?.code ?? "") === "not-found") await syncUserRegistry(user, stateRef.current.profileName || user.displayName || "");
			else if (!isFirestoreOfflineError(error)) console.warn("userRegistry presence flush failed:", error);
		} finally {
			presenceFlushInFlightRef.current = false;
		}
	}, [
		calibrateServerClockOffset,
		clientAppVersion,
		clientPlatform,
		syncUserRegistry
	]);
	const dailyActiveRecordedRef = (0, import_react.useRef)(null);
	const recordDailyActiveClient = (0, import_react.useCallback)(async (user) => {
		if (!user || !user.emailVerified) return;
		const todayEat = toEatDateString();
		const cacheVal = `${user.uid}:${todayEat}`;
		if (dailyActiveRecordedRef.current === cacheVal) return;
		const storageKey = `callanalyzer.dailyActiveDate.${user.uid}`;
		try {
			if (localStorage.getItem(storageKey) === todayEat) {
				dailyActiveRecordedRef.current = cacheVal;
				return;
			}
		} catch {}
		dailyActiveRecordedRef.current = cacheVal;
		const docId = `${todayEat}_${user.uid}`;
		try {
			await setDoc(doc(db, "dailyActive", docId), {
				uid: user.uid,
				date: todayEat,
				openedAt: serverTimestamp()
			});
			try {
				localStorage.setItem(storageKey, todayEat);
			} catch {}
		} catch (error) {
			if ((error?.code ?? "") === "permission-denied") try {
				localStorage.setItem(storageKey, todayEat);
			} catch {}
			else if (dailyActiveRecordedRef.current === cacheVal) dailyActiveRecordedRef.current = null;
		}
	}, []);
	const persistWorkspaceToCloud = (0, import_react.useCallback)(async (user, overrides, options) => {
		if (!user || !user.emailVerified) return false;
		const s = stateRef.current;
		const meta = accountMetaRef.current;
		const nextPhone = overrides?.phone !== void 0 ? overrides.phone : meta.phone;
		const nextBio = overrides?.bio !== void 0 ? overrides.bio : meta.bio;
		const hasExplicitPhoto = overrides?.photoURL !== void 0 || meta.photoExplicitlySet;
		const nextPhotoURL = overrides?.photoURL !== void 0 ? overrides.photoURL : meta.photoExplicitlySet ? meta.photoURL : meta.photoURL ?? s.userPhotoUrl ?? user.photoURL ?? null;
		const nextTermsAccepted = overrides?.termsAccepted !== void 0 ? overrides.termsAccepted : meta.termsAccepted;
		const nextTermsAcceptedAt = overrides?.termsAcceptedAt !== void 0 ? overrides.termsAcceptedAt : meta.termsAcceptedAt;
		const rawDisplayName = overrides?.profileName ?? (s.profileName || user.displayName || "");
		const safeTheme = (overrides?.theme ?? s.theme) === "light" ? "light" : "dark-gray";
		const cleanEmail = clampStr((user.email || "").trim(), 254);
		const cleanDisplayName = clampStr(typeof rawDisplayName === "string" ? rawDisplayName : "", 120);
		const cleanPhone = overrides?.phone !== void 0 ? typeof nextPhone === "string" && nextPhone.trim().length > 0 ? clampStr(nextPhone.trim(), 40) : null : typeof nextPhone === "string" && nextPhone.trim().length > 0 ? clampStr(nextPhone.trim(), 40) : void 0;
		const cleanBio = overrides?.bio !== void 0 ? typeof nextBio === "string" && nextBio.trim().length > 0 ? clampStr(nextBio.trim(), 160) : null : typeof nextBio === "string" && nextBio.trim().length > 0 ? clampStr(nextBio.trim(), 160) : void 0;
		const cleanPhotoURL = hasExplicitPhoto ? typeof nextPhotoURL === "string" && nextPhotoURL.trim().length > 0 ? clampStr(nextPhotoURL.trim(), 500) : null : typeof nextPhotoURL === "string" && nextPhotoURL.trim().length > 0 ? clampStr(nextPhotoURL.trim(), 500) : void 0;
		const cleanTermsAccepted = typeof nextTermsAccepted === "boolean" ? nextTermsAccepted : void 0;
		const cleanTermsAcceptedAt = typeof nextTermsAcceptedAt === "number" && Number.isFinite(nextTermsAcceptedAt) && nextTermsAcceptedAt >= 0 ? Math.round(nextTermsAcceptedAt) : void 0;
		const cleanTariffs = sanitizeTariffs(overrides?.tariffs ?? s.tariffs);
		const cleanSimLabels = sanitizeSimLabels(overrides?.simLabels ?? s.simLabels);
		const cleanCalendarPrefs = sanitizeCalendarPrefs(overrides?.calendarPrefs ?? s.calendarPrefs);
		const cleanReminderPrefs = sanitizeReminderPrefs(overrides?.reminderPrefs ?? s.reminderPrefs);
		const cleanVoiceBundles = sanitizeVoiceBundles(overrides?.voiceBundles ?? s.voiceBundles);
		const cleanCallLogSyncEnabled = Boolean(overrides?.callLogSyncEnabled ?? s.callLogSyncEnabled);
		const cleanNotificationsEnabled = Boolean(overrides?.notificationsEnabled ?? s.notificationsEnabled);
		const payload = {
			uid: user.uid,
			displayName: cleanDisplayName,
			email: cleanEmail,
			...cleanPhone !== void 0 ? { phone: cleanPhone } : {},
			...cleanBio !== void 0 ? { bio: cleanBio } : {},
			...cleanPhotoURL !== void 0 ? { photoURL: cleanPhotoURL } : {},
			...cleanTermsAccepted !== void 0 ? { termsAccepted: cleanTermsAccepted } : {},
			...cleanTermsAcceptedAt !== void 0 ? { termsAcceptedAt: cleanTermsAcceptedAt } : {},
			theme: safeTheme,
			notificationsEnabled: cleanNotificationsEnabled,
			tariffs: cleanTariffs,
			simLabels: cleanSimLabels,
			calendarPrefs: cleanCalendarPrefs,
			reminderPrefs: cleanReminderPrefs,
			voiceBundles: cleanVoiceBundles,
			callLogSyncEnabled: cleanCallLogSyncEnabled,
			syncedAt: serverTimestamp()
		};
		const path = `users/${user.uid}`;
		const userDocRef = doc(db, "users", user.uid);
		const diag = userDocDiagRef.current;
		const useUpdateDoc = diag.exists && !diag.hasLegacyKeys && diag.hasUid && diag.uidMatches;
		let writeMode = useUpdateDoc ? "updateDoc" : "setDoc";
		const attempts = [];
		const errCodeOf = (err) => {
			const raw = err?.code;
			return typeof raw === "string" ? raw : "unknown";
		};
		const isPermDenied = (err) => {
			const code = errCodeOf(err).toLowerCase();
			const msg = (err instanceof Error ? err.message : String(err ?? "")).toLowerCase();
			return code.includes("permission-denied") || msg.includes("missing or insufficient permissions");
		};
		const writeCanonicalPayload = async (docPayload, preferUpdate, label) => {
			if (preferUpdate) try {
				const { uid: _omitUid, ...updatePayload } = docPayload;
				writeMode = "updateDoc";
				await updateDoc(userDocRef, updatePayload);
				attempts.push(`${label}:updateDoc:ok`);
				return Object.keys(docPayload);
			} catch (updateErr) {
				const code = errCodeOf(updateErr);
				attempts.push(`${label}:updateDoc:${code}`);
				if (code === "not-found") {
					writeMode = "setDoc";
					await setDoc(userDocRef, docPayload);
					attempts.push(`${label}:setDoc-after-notfound:ok`);
					return Object.keys(docPayload);
				}
				if (isPermDenied(updateErr)) {
					try {
						await user.getIdToken(true);
					} catch {}
					writeMode = "setDoc";
					try {
						await setDoc(userDocRef, docPayload);
						attempts.push(`${label}:setDoc-after-perm:ok`);
						return Object.keys(docPayload);
					} catch (setErr) {
						attempts.push(`${label}:setDoc-after-perm:${errCodeOf(setErr)}`);
						throw setErr;
					}
				}
				throw updateErr;
			}
			writeMode = "setDoc";
			try {
				await setDoc(userDocRef, docPayload);
				attempts.push(`${label}:setDoc:ok`);
				return Object.keys(docPayload);
			} catch (setErr) {
				attempts.push(`${label}:setDoc:${errCodeOf(setErr)}`);
				throw setErr;
			}
		};
		const buildTargetedOverrideUpdate = (includeExtended) => {
			if (!overrides) return null;
			const patch = { syncedAt: serverTimestamp() };
			let hasFields = false;
			if (overrides.profileName !== void 0) {
				patch.displayName = cleanDisplayName;
				hasFields = true;
			}
			if (overrides.phone !== void 0) {
				patch.phone = cleanPhone ?? null;
				hasFields = true;
			}
			if (includeExtended && overrides.bio !== void 0) {
				patch.bio = cleanBio ?? null;
				hasFields = true;
			}
			if (overrides.photoURL !== void 0) {
				patch.photoURL = cleanPhotoURL ?? null;
				hasFields = true;
			}
			if (overrides.termsAccepted !== void 0 && cleanTermsAccepted !== void 0) {
				patch.termsAccepted = cleanTermsAccepted;
				hasFields = true;
			}
			if (overrides.termsAcceptedAt !== void 0 && cleanTermsAcceptedAt !== void 0) {
				patch.termsAcceptedAt = cleanTermsAcceptedAt;
				hasFields = true;
			}
			if (overrides.theme !== void 0) {
				patch.theme = safeTheme;
				hasFields = true;
			}
			if (overrides.notificationsEnabled !== void 0) {
				patch.notificationsEnabled = cleanNotificationsEnabled;
				hasFields = true;
			}
			if (overrides.tariffs !== void 0) {
				patch.tariffs = cleanTariffs;
				hasFields = true;
			}
			if (overrides.simLabels !== void 0) {
				patch.simLabels = cleanSimLabels;
				hasFields = true;
			}
			if (overrides.calendarPrefs !== void 0) {
				patch.calendarPrefs = cleanCalendarPrefs;
				hasFields = true;
			}
			if (overrides.reminderPrefs !== void 0) {
				patch.reminderPrefs = cleanReminderPrefs;
				hasFields = true;
			}
			if (overrides.voiceBundles !== void 0) {
				patch.voiceBundles = cleanVoiceBundles;
				hasFields = true;
			}
			if (includeExtended && overrides.callLogSyncEnabled !== void 0) {
				patch.callLogSyncEnabled = cleanCallLogSyncEnabled;
				hasFields = true;
			}
			return hasFields ? patch : null;
		};
		try {
			setSyncStatus("syncing");
			let writtenKeys = null;
			let lastErr = null;
			if (useUpdateDoc && overrides) {
				const targetedPrimary = buildTargetedOverrideUpdate(true);
				if (targetedPrimary) try {
					writeMode = "updateDoc";
					await updateDoc(userDocRef, targetedPrimary);
					attempts.push("targeted-primary:updateDoc:ok");
					writtenKeys = Array.from(/* @__PURE__ */ new Set([...diag.existingKeys, ...Object.keys(targetedPrimary)]));
				} catch (targetedErr) {
					attempts.push(`targeted-primary:updateDoc:${errCodeOf(targetedErr)}`);
					lastErr = targetedErr;
					if (!isPermDenied(targetedErr) && errCodeOf(targetedErr) !== "not-found") throw targetedErr;
				}
			}
			if (!writtenKeys) try {
				writtenKeys = await writeCanonicalPayload(payload, useUpdateDoc, "primary");
			} catch (primaryErr) {
				if (!isPermDenied(primaryErr)) throw primaryErr;
				let recoveredKeys = null;
				lastErr = primaryErr;
				if (!recoveredKeys && "bio" in payload) {
					const { bio: _omitBio, ...noBioPayload } = payload;
					try {
						recoveredKeys = await writeCanonicalPayload(noBioPayload, false, "no-bio");
					} catch (err) {
						lastErr = err;
					}
				}
				if (!recoveredKeys && diag.exists) {
					const targetedNoBio = buildTargetedOverrideUpdate(false);
					if (targetedNoBio) try {
						writeMode = "updateDoc";
						await updateDoc(userDocRef, targetedNoBio);
						attempts.push("targeted-no-bio:updateDoc:ok");
						recoveredKeys = Array.from(/* @__PURE__ */ new Set([...diag.existingKeys, ...Object.keys(targetedNoBio)]));
					} catch (err) {
						attempts.push(`targeted-no-bio:updateDoc:${errCodeOf(err)}`);
						lastErr = err;
					}
				}
				if (!recoveredKeys) {
					const { onlySavedContactsReminder: _omitSavedOnly, weeklyReconnectGoal: _omitGoal, ...legacyReminderPrefs } = cleanReminderPrefs;
					const { bio: _omitBio2, callLogSyncEnabled: _omitCallLogSync, ...basePayload } = payload;
					const legacyCompatPayload = {
						...basePayload,
						theme: safeTheme === "light" ? "light" : "dark",
						reminderPrefs: legacyReminderPrefs,
						syncedAt: serverTimestamp()
					};
					try {
						recoveredKeys = await writeCanonicalPayload(legacyCompatPayload, false, "legacy-compat");
					} catch (err) {
						lastErr = err;
					}
				}
				if (!recoveredKeys) throw lastErr;
				writtenKeys = recoveredKeys;
			}
			userDocDiagRef.current = {
				exists: true,
				hasUid: true,
				uidMatches: true,
				emailMatches: true,
				existingKeys: writtenKeys,
				hasLegacyKeys: false,
				existingShape: userDocDiagRef.current.existingShape
			};
			setSyncStatus("synced");
			setLastSyncedAt(Date.now());
			return true;
		} catch (error) {
			if (isFirestoreOfflineError(error)) {
				setSyncStatus("offline");
				return false;
			}
			if (options?.silentOnPermissionDenied && isPermDenied(error)) {
				console.warn("Workspace cloud sync skipped (kept saved locally):", attempts.join(", "));
				setSyncStatus("synced");
				return false;
			}
			const preflightFailures = [];
			if (!/^[a-zA-Z0-9_-]{1,128}$/.test(user.uid)) preflightFailures.push("uidPattern");
			if (auth.currentUser?.uid !== user.uid) preflightFailures.push("authUidMismatch");
			if (!user.emailVerified) preflightFailures.push("emailNotVerified");
			if (cleanDisplayName.length > 120) preflightFailures.push("displayNameLen");
			if (cleanEmail.length > 254) preflightFailures.push("emailLen");
			if (typeof cleanPhone === "string" && cleanPhone.length > 40) preflightFailures.push("phoneLen");
			if (typeof cleanBio === "string" && cleanBio.length > 160) preflightFailures.push("bioLen");
			if (typeof cleanPhotoURL === "string" && cleanPhotoURL.length > 500) preflightFailures.push("photoLen");
			if (![
				"dark",
				"dark-gray",
				"light"
			].includes(safeTheme)) preflightFailures.push("theme");
			if (!Number.isFinite(cleanTariffs.sim1RatePerMin) || cleanTariffs.sim1RatePerMin < 0 || cleanTariffs.sim1RatePerMin > 1e3) preflightFailures.push("tariffs.sim1RatePerMin");
			if (!Number.isFinite(cleanTariffs.sim2RatePerMin) || cleanTariffs.sim2RatePerMin < 0 || cleanTariffs.sim2RatePerMin > 1e3) preflightFailures.push("tariffs.sim2RatePerMin");
			if (!["per-second", "per-minute"].includes(cleanTariffs.billingMode)) preflightFailures.push("tariffs.billingMode");
			if (!Number.isFinite(cleanTariffs.monthlyBudgetEtb) || cleanTariffs.monthlyBudgetEtb < 0 || cleanTariffs.monthlyBudgetEtb > 1e6) preflightFailures.push("tariffs.monthlyBudgetEtb");
			if (!cleanSimLabels.sim1Label || cleanSimLabels.sim1Label.length > 40) preflightFailures.push("sim1Label");
			if (!cleanSimLabels.sim2Label || cleanSimLabels.sim2Label.length > 40) preflightFailures.push("sim2Label");
			if (!["english", "amharic"].includes(cleanCalendarPrefs.defaultLang)) preflightFailures.push("calendarPrefs.defaultLang");
			if (typeof cleanCalendarPrefs.defaultGeezNumerals !== "boolean") preflightFailures.push("calendarPrefs.defaultGeezNumerals");
			if (!["ec-first", "both"].includes(cleanCalendarPrefs.dateDisplay)) preflightFailures.push("calendarPrefs.dateDisplay");
			if (!Number.isFinite(cleanReminderPrefs.callbackDelayMinutes) || cleanReminderPrefs.callbackDelayMinutes < 5 || cleanReminderPrefs.callbackDelayMinutes > 1440) preflightFailures.push("reminderPrefs.callbackDelayMinutes");
			if (![
				5,
				7,
				10
			].includes(cleanReminderPrefs.missedCallReminderDelayMinutes)) preflightFailures.push("missedCallReminderDelayMinutes");
			if (!Number.isFinite(cleanReminderPrefs.eventLeadDays) || cleanReminderPrefs.eventLeadDays < 0 || cleanReminderPrefs.eventLeadDays > 60) preflightFailures.push("reminderPrefs.eventLeadDays");
			if (!Number.isFinite(cleanReminderPrefs.quietContactDays) || cleanReminderPrefs.quietContactDays < 3 || cleanReminderPrefs.quietContactDays > 180) preflightFailures.push("reminderPrefs.quietContactDays");
			if (!Number.isFinite(cleanReminderPrefs.quietStartHour) || cleanReminderPrefs.quietStartHour < 0 || cleanReminderPrefs.quietStartHour > 23) preflightFailures.push("reminderPrefs.quietStartHour");
			if (!Number.isFinite(cleanReminderPrefs.quietEndHour) || cleanReminderPrefs.quietEndHour < 0 || cleanReminderPrefs.quietEndHour > 23) preflightFailures.push("reminderPrefs.quietEndHour");
			["sim1", "sim2"].forEach((slotKey) => {
				const slot = cleanVoiceBundles[slotKey];
				if (typeof slot.enabled !== "boolean") preflightFailures.push(`voiceBundles.${slotKey}.enabled`);
				if (typeof slot.name !== "string" || slot.name.length > 60) preflightFailures.push(`voiceBundles.${slotKey}.name`);
				if (!Number.isFinite(slot.totalMinutes) || slot.totalMinutes < 0 || slot.totalMinutes > 1e5) preflightFailures.push(`voiceBundles.${slotKey}.totalMinutes`);
				if (!Number.isFinite(slot.priceEtb) || slot.priceEtb < 0 || slot.priceEtb > 1e6) preflightFailures.push(`voiceBundles.${slotKey}.priceEtb`);
				if (!Number.isFinite(slot.startedAt) || slot.startedAt < 0) preflightFailures.push(`voiceBundles.${slotKey}.startedAt`);
				if (!Number.isFinite(slot.expiresAt) || slot.expiresAt < 0) preflightFailures.push(`voiceBundles.${slotKey}.expiresAt`);
			});
			const tokenRes = await user.getIdTokenResult().catch(() => null);
			const tokenEmail = typeof tokenRes?.claims?.email === "string" ? tokenRes.claims.email : null;
			if (tokenEmail && tokenEmail.toLowerCase() !== cleanEmail.toLowerCase()) preflightFailures.push("tokenEmailMismatch");
			let pingProbe = "skipped";
			let registryPingProbe = "skipped";
			if (isPermDenied(error) && diag.exists) {
				try {
					await updateDoc(userDocRef, { syncedAt: serverTimestamp() });
					pingProbe = "ok";
				} catch (probeErr) {
					pingProbe = errCodeOf(probeErr);
				}
				try {
					await updateDoc(doc(db, "userRegistry", user.uid), { lastActiveAt: serverTimestamp() });
					registryPingProbe = "ok";
				} catch (regProbeErr) {
					registryPingProbe = errCodeOf(regProbeErr);
				}
			}
			console.error("Workspace write diagnostic:", JSON.stringify({
				writeMode,
				preflightFailures,
				pingProbe,
				registryPingProbe,
				overrideKeys: overrides ? Object.keys(overrides) : [],
				attempts,
				voiceBundlesMeta: {
					sim1: {
						enabled: cleanVoiceBundles.sim1.enabled,
						nameLen: cleanVoiceBundles.sim1.name.length,
						totalMinutes: cleanVoiceBundles.sim1.totalMinutes,
						priceEtb: cleanVoiceBundles.sim1.priceEtb,
						startedAt: cleanVoiceBundles.sim1.startedAt,
						expiresAt: cleanVoiceBundles.sim1.expiresAt
					},
					sim2: {
						enabled: cleanVoiceBundles.sim2.enabled,
						nameLen: cleanVoiceBundles.sim2.name.length,
						totalMinutes: cleanVoiceBundles.sim2.totalMinutes,
						priceEtb: cleanVoiceBundles.sim2.priceEtb,
						startedAt: cleanVoiceBundles.sim2.startedAt,
						expiresAt: cleanVoiceBundles.sim2.expiresAt
					}
				},
				tokenDiag: tokenRes ? {
					emailVerified: tokenRes.claims?.email_verified ?? null,
					hasTokenEmail: Boolean(tokenEmail),
					tokenEmailMatches: Boolean(tokenEmail) && tokenEmail.toLowerCase() === cleanEmail.toLowerCase(),
					signInProvider: tokenRes.signInProvider ?? null
				} : null,
				docDiag: {
					exists: diag.exists,
					hasUid: diag.hasUid,
					uidMatches: diag.uidMatches,
					emailMatches: diag.emailMatches,
					hasLegacyKeys: diag.hasLegacyKeys,
					existingKeyCount: diag.existingKeys.length,
					existingShape: diag.existingShape
				},
				calendarPrefs: cleanCalendarPrefs,
				reminderKeys: Object.keys(cleanReminderPrefs),
				simLabelsLens: [cleanSimLabels.sim1Label.length, cleanSimLabels.sim2Label.length],
				theme: safeTheme
			}));
			setSyncStatus("error");
			handleFirestoreError(error, OperationType.WRITE, path);
		}
	}, []);
	const ensureWorkspaceReady = (0, import_react.useCallback)(async (uid) => {
		const entry = workspaceReadyRef.current;
		if (entry && entry.uid === uid) await entry.promise;
	}, []);
	const openAuthPrompt = (0, import_react.useCallback)((mode = "signin", reason) => {
		setAuthPromptReason(reason ?? null);
		setAuthPromptMode(mode);
	}, []);
	const closeAuthPrompt = (0, import_react.useCallback)(() => {
		setAuthPromptMode("closed");
		setAuthPromptReason(null);
	}, []);
	const enterGuestMode = (0, import_react.useCallback)(() => {
		hydratedUidRef.current = null;
		setHydratedUid(null);
		workspaceReadyRef.current = null;
		isAdminRef.current = false;
		setIsAdmin(false);
		setPinLockoutUntil(0);
		accountMetaRef.current = {
			phone: null,
			bio: null,
			photoURL: null,
			photoExplicitlySet: false,
			termsAccepted: null,
			termsAcceptedAt: null
		};
		userDocDiagRef.current = {
			exists: false,
			hasUid: false,
			uidMatches: false,
			emailMatches: false,
			existingKeys: [],
			hasLegacyKeys: false
		};
		setUserPhone(null);
		const demoCalls = buildSampleCalls();
		applySnapshotToState({
			...createEmptySnapshot(),
			calls: demoCalls,
			contacts: {},
			scheduledCalls: [],
			favoritesArray: [],
			profileName: "Guest Preview"
		});
		setIsGuest(true);
		setAuthPromptMode("closed");
		setAuthPromptReason(null);
		setSyncStatus("guest");
		setLastSyncedAt(null);
		showNotice(uiLang === "am" ? "በእንግዳ ሁኔታ ጊዜያዊ ሙከራ እየታየ ነው።" : "Viewing temporary demo in Guest mode.");
	}, [
		applySnapshotToState,
		showNotice,
		uiLang
	]);
	const exitGuestMode = (0, import_react.useCallback)(() => {
		setIsGuest(false);
		setAuthPromptMode("closed");
		setAuthPromptReason(null);
		applySnapshotToState(createEmptySnapshot());
		setSyncStatus("signed-out");
		setLastSyncedAt(null);
	}, [applySnapshotToState]);
	const requireSignedInUser = (0, import_react.useCallback)((actionReason) => {
		const user = auth.currentUser;
		if (!user || !user.emailVerified) {
			if (cachedSessionRef.current?.emailVerified) {
				showNotice("Reconnect to the internet to complete this cloud action.", "warning");
				return null;
			}
			if (isGuestRef.current) openAuthPrompt("signin", actionReason ?? "Login or create an account to save or import your own data.");
			else showNotice("Sign in to your verified account to modify data.");
			return null;
		}
		return user;
	}, [openAuthPrompt, showNotice]);
	const requireLocalAccountUid = (0, import_react.useCallback)((actionReason) => {
		const uid = getActiveVerifiedUid();
		if (uid) return uid;
		if (isGuestRef.current) openAuthPrompt("signin", actionReason ?? "Login or create an account to save or import your own data.");
		else showNotice("Sign in to your verified account to modify data.");
		return null;
	}, [
		getActiveVerifiedUid,
		openAuthPrompt,
		showNotice
	]);
	(0, import_react.useEffect)(() => {
		let unsubWorkspace = null;
		let unsubAdmin = null;
		let cancelled = false;
		let activeRun = 0;
		const cleanupListeners = () => {
			unsubWorkspace?.();
			unsubWorkspace = null;
			unsubAdmin?.();
			unsubAdmin = null;
		};
		clearLegacyUnscopedKeys();
		const isNavigatorOffline = () => typeof navigator !== "undefined" && navigator.onLine === false;
		const applyHydratedScope = (uid, scoped, pendingReg, bioStatus, photoFallback, preserveExistingSessionState) => {
			applySnapshotToState(scoped);
			if (bioStatus) {
				biometricStatusRef.current = bioStatus;
				setBiometricStatus(bioStatus);
				if (bioStatus.hasSavedLogin) clearNativeBiometricLogin().catch(() => {});
			}
			if (!preserveExistingSessionState) {
				const skipLockOnce = skipInitialLockOnFreshSignInRef.current;
				skipInitialLockOnFreshSignInRef.current = false;
				lastActivityAtRef.current = Date.now();
				backgroundedAtRef.current = null;
				setIsLocked(!skipLockOnce && (Boolean(scoped.pinHash) || Boolean(bioStatus?.available && bioStatus?.unlockEnabled)));
			}
			const storedLockout = readPinLockoutState(userStorageKey(uid, "pinLockout"));
			setPinLockoutUntil(storedLockout.lockUntil > Date.now() ? storedLockout.lockUntil : 0);
			localProfileUpdatedAtRef.current = scoped.profileUpdatedAt;
			const initialHydratedPhone = pendingReg?.phone ?? (scoped.userPhoneExplicitlySet ? scoped.userPhone : null);
			const initialHydratedPhoto = scoped.userPhotoExplicitlySet ? scoped.userPhotoUrl : scoped.userPhotoUrl ?? photoFallback ?? null;
			accountMetaRef.current = {
				phone: initialHydratedPhone,
				bio: scoped.userBio?.trim() || null,
				photoURL: initialHydratedPhoto,
				photoExplicitlySet: scoped.userPhotoExplicitlySet,
				termsAccepted: pendingReg ? pendingReg.termsAccepted : null,
				termsAcceptedAt: pendingReg ? pendingReg.termsAcceptedAt : null
			};
			setUserPhone(initialHydratedPhone);
			setUserPhotoUrlState(initialHydratedPhoto);
			setUserBioState(scoped.userBio || "");
			hydratedUidRef.current = uid;
			setHydratedUid(uid);
		};
		let authSettled = false;
		const bootCached = readCachedSessionMeta();
		if (bootCached?.emailVerified) (async () => {
			const bioPromise = hasNativeBiometricPlugin() ? Promise.race([getNativeBiometricStatus(bootCached.uid), new Promise((resolve) => window.setTimeout(() => resolve(null), 250))]) : Promise.resolve(null);
			const [{ snapshot: scoped, pendingReg }, bioStatus] = await Promise.all([readScopedUserStateAsync(bootCached.uid), bioPromise]);
			if (cancelled || authSettled || isGuestRef.current) return;
			preHydratedRef.current = {
				uid: bootCached.uid,
				pendingReg,
				bioStatus
			};
			applyHydratedScope(bootCached.uid, scoped, pendingReg, bioStatus, bootCached.photoURL, false);
			setSyncStatus(isNavigatorOffline() ? "offline" : "syncing");
			setAuthLoading(false);
		})();
		const offlineFastUnblockTimer = window.setTimeout(() => {
			if (!cancelled && !authSettled) {
				const cached = cachedSessionRef.current;
				if (cached?.emailVerified && hydratedUidRef.current !== cached.uid) return;
				setAuthLoading(false);
				if (cached?.emailVerified && hydratedUidRef.current === cached.uid) setSyncStatus("offline");
			}
		}, 450);
		if (!isNativeCapacitor() && !isNavigatorOffline()) getRedirectResult(auth).then((redirectRes) => {
			if (cancelled || !redirectRes?.user) return;
			setIsGuest(false);
			setAuthPromptMode("closed");
			setAuthPromptReason(null);
			showNotice(`Signed in as ${redirectRes.user.displayName || redirectRes.user.email || "Google user"}.`);
		}).catch((err) => {
			if (cancelled) return;
			const code = err?.code ?? "";
			if (code && code !== "auth/no-auth-event" && code !== "auth/cancelled-popup-request") showNotice(`Google Sign-In could not finish (${code}). Please try again or use Email Login.`);
		});
		const unsubAuth = onAuthStateChanged(auth, async (user) => {
			authSettled = true;
			window.clearTimeout(offlineFastUnblockTimer);
			const myRun = ++activeRun;
			cleanupListeners();
			if (!user) {
				writeSessionHintStorage(false);
				setCachedSession(null);
				preHydratedRef.current = null;
				hydratedUidRef.current = null;
				setHydratedUid(null);
				workspaceReadyRef.current = null;
				isAdminRef.current = false;
				setIsAdmin(false);
				setPinLockoutUntil(0);
				accountMetaRef.current = {
					phone: null,
					bio: null,
					photoURL: null,
					photoExplicitlySet: false,
					termsAccepted: null,
					termsAcceptedAt: null
				};
				userDocDiagRef.current = {
					exists: false,
					hasUid: false,
					uidMatches: false,
					emailMatches: false,
					existingKeys: [],
					hasLegacyKeys: false
				};
				setUserPhone(null);
				setUserPhotoUrlState(null);
				setUserBioState("");
				if (!isGuestRef.current) {
					applySnapshotToState(createEmptySnapshot());
					setSyncStatus("signed-out");
				}
				clearLegacyUnscopedKeys();
				setLastSyncedAt(null);
				setAuthUser(null);
				setAuthLoading(false);
				return;
			}
			writeSessionHintStorage(true);
			if (!user.emailVerified) {
				setCachedSession(null);
				preHydratedRef.current = null;
				hydratedUidRef.current = null;
				setHydratedUid(null);
				workspaceReadyRef.current = null;
				isAdminRef.current = false;
				setIsAdmin(false);
				setPinLockoutUntil(0);
				setIsGuest(false);
				setAuthPromptMode("closed");
				setAuthPromptReason(null);
				applySnapshotToState(createEmptySnapshot());
				setSyncStatus("unverified");
				setAuthUser(user);
				setAuthLoading(false);
				return;
			}
			const uid = user.uid;
			setCachedSession({
				uid,
				displayName: user.displayName ?? null,
				email: user.email ?? null,
				photoURL: user.photoURL ?? null,
				emailVerified: true,
				providerId: detectAuthProvider(user)
			});
			const cachedPreHydration = preHydratedRef.current?.uid === uid && hydratedUidRef.current === uid ? preHydratedRef.current : null;
			preHydratedRef.current = null;
			let pendingReg = cachedPreHydration?.pendingReg ?? null;
			let initialHydratedPhone = accountMetaRef.current.phone;
			let initialHydratedPhoto = accountMetaRef.current.photoURL;
			let initialHydratedName = stateRef.current.profileName || user.displayName || "";
			let initialHydratedBio = stateRef.current.userBio?.trim() || null;
			setIsGuest(false);
			setAuthPromptMode("closed");
			setAuthPromptReason(null);
			clearLegacyUnscopedKeys();
			if (!cachedPreHydration) {
				hydratedUidRef.current = null;
				setHydratedUid(null);
				isAdminRef.current = false;
				setIsAdmin(false);
				applySnapshotToState(createEmptySnapshot());
				const bioPromise = hasNativeBiometricPlugin() ? Promise.race([getNativeBiometricStatus(uid), new Promise((resolve) => window.setTimeout(() => resolve(null), 600))]) : Promise.resolve(null);
				const [{ snapshot: scoped, pendingReg: loadedPendingReg }, bioStatus] = await Promise.all([readScopedUserStateAsync(uid), bioPromise]);
				if (cancelled || myRun !== activeRun || auth.currentUser?.uid !== uid) return;
				pendingReg = loadedPendingReg;
				applyHydratedScope(uid, scoped, pendingReg, bioStatus, user.photoURL ?? null, false);
				initialHydratedPhone = accountMetaRef.current.phone;
				initialHydratedPhoto = accountMetaRef.current.photoURL;
				initialHydratedName = scoped.profileName || user.displayName || "";
				initialHydratedBio = scoped.userBio?.trim() || null;
			}
			setAuthUser(user);
			setAuthLoading(false);
			setSyncStatus(isNavigatorOffline() ? "offline" : "syncing");
			if (typeof navigator !== "undefined" && navigator.storage && typeof navigator.storage.persist === "function") navigator.storage.persist().catch(() => {});
			if (!isNavigatorOffline()) {
				recordDailyActiveClient(user);
				syncUserRegistry(user, initialHydratedName, initialHydratedPhone, initialHydratedPhoto, initialHydratedBio).catch(() => {});
			}
			let resolveWorkspaceReady;
			const readyPromise = new Promise((resolve) => {
				resolveWorkspaceReady = resolve;
			});
			workspaceReadyRef.current = {
				uid,
				promise: readyPromise
			};
			const adminDocRef = doc(db, "admins", uid);
			if (!isNavigatorOffline()) getDocFromServer(adminDocRef).catch(() => getDoc(adminDocRef)).then((adminSnap) => {
				if (!cancelled && myRun === activeRun) {
					const exists = adminSnap.exists();
					isAdminRef.current = exists;
					setIsAdmin(exists);
				}
			}).catch(() => {
				if (!cancelled && myRun === activeRun) {
					isAdminRef.current = false;
					setIsAdmin(false);
				}
			});
			unsubAdmin = onSnapshot(adminDocRef, (adminSnap) => {
				if (cancelled || myRun !== activeRun) return;
				const exists = adminSnap.exists();
				isAdminRef.current = exists;
				setIsAdmin(exists);
			}, () => {});
			let currentOp = OperationType.GET;
			let currentPath = `users/${uid}`;
			const userDocRef = doc(db, "users", uid);
			const attachWorkspaceSnapshotListener = () => {
				if (cancelled || myRun !== activeRun) return;
				unsubWorkspace?.();
				unsubWorkspace = onSnapshot(userDocRef, (snap) => {
					if (!snap.exists()) return;
					const data = snap.data();
					const snapKeys = Object.keys(data);
					const allowedSnapKeys = /* @__PURE__ */ new Set([
						"uid",
						"displayName",
						"email",
						"phone",
						"bio",
						"photoURL",
						"termsAccepted",
						"termsAcceptedAt",
						"theme",
						"notificationsEnabled",
						"tariffs",
						"simLabels",
						"calendarPrefs",
						"reminderPrefs",
						"voiceBundles",
						"callLogSyncEnabled",
						"syncedAt"
					]);
					if (!snap.metadata.hasPendingWrites) userDocDiagRef.current = {
						exists: true,
						hasUid: Object.prototype.hasOwnProperty.call(data, "uid"),
						uidMatches: data.uid === uid,
						emailMatches: typeof data.email === "string" && typeof user.email === "string" && data.email.toLowerCase() === user.email.toLowerCase(),
						existingKeys: snapKeys,
						hasLegacyKeys: snapKeys.some((k) => !allowedSnapKeys.has(k)),
						existingShape: {
							theme: typeof data.theme === "string" ? data.theme : null,
							tariffsKeys: data.tariffs && typeof data.tariffs === "object" ? Object.keys(data.tariffs) : [],
							simLabelsKeys: data.simLabels && typeof data.simLabels === "object" ? Object.keys(data.simLabels) : [],
							calendarPrefsKeys: data.calendarPrefs && typeof data.calendarPrefs === "object" ? Object.keys(data.calendarPrefs) : [],
							reminderKeys: data.reminderPrefs && typeof data.reminderPrefs === "object" ? Object.keys(data.reminderPrefs) : [],
							voiceBundleKeys: data.voiceBundles && typeof data.voiceBundles === "object" ? Object.keys(data.voiceBundles) : [],
							sim1BundleKeys: data.voiceBundles && typeof data.voiceBundles === "object" && data.voiceBundles.sim1 && typeof data.voiceBundles.sim1 === "object" ? Object.keys(data.voiceBundles.sim1) : [],
							sim2BundleKeys: data.voiceBundles && typeof data.voiceBundles === "object" && data.voiceBundles.sim2 && typeof data.voiceBundles.sim2 === "object" ? Object.keys(data.voiceBundles.sim2) : [],
							syncedAtType: data.syncedAt instanceof Timestamp ? "timestamp" : typeof data.syncedAt
						}
					};
					const recentlyChangedThemeLocally = Date.now() - lastLocalThemeChangeAtRef.current < 5e3;
					const recentlyChangedProfileLocally = Date.now() - lastLocalProfileChangeAtRef.current < 6e3;
					const snapSyncedAtMs = data.syncedAt instanceof Timestamp ? data.syncedAt.toMillis() : data.syncedAt && typeof data.syncedAt.toMillis === "function" ? data.syncedAt.toMillis() : 0;
					const localProfileIsNewer = localProfileUpdatedAtRef.current > 0 && localProfileUpdatedAtRef.current > snapSyncedAtMs + 2e3;
					if (!snap.metadata.hasPendingWrites && !recentlyChangedThemeLocally && themePreferenceRef.current !== "system" && (data.theme === "dark" || data.theme === "dark-gray" || data.theme === "light")) {
						const incomingTheme = data.theme === "light" ? "light" : "dark-gray";
						themePreferenceRef.current = incomingTheme;
						stateRef.current = {
							...stateRef.current,
							theme: incomingTheme
						};
						setThemePreferenceState(incomingTheme);
					}
					if (!snap.metadata.hasPendingWrites && !recentlyChangedProfileLocally && !localProfileIsNewer) {
						if (typeof data.displayName === "string" && data.displayName.trim()) setProfileNameState(data.displayName);
						if (Object.prototype.hasOwnProperty.call(data, "phone")) {
							const incomingPhone = typeof data.phone === "string" && data.phone.trim() ? data.phone.trim() : null;
							accountMetaRef.current.phone = incomingPhone;
							setUserPhone(incomingPhone);
						}
						if (Object.prototype.hasOwnProperty.call(data, "bio")) {
							const incomingBio = typeof data.bio === "string" && data.bio.trim() ? data.bio.trim() : "";
							accountMetaRef.current.bio = incomingBio || null;
							setUserBioState(incomingBio);
						}
						if (Object.prototype.hasOwnProperty.call(data, "photoURL")) {
							const incomingPhoto = typeof data.photoURL === "string" && data.photoURL.trim() ? data.photoURL.trim() : null;
							accountMetaRef.current.photoURL = incomingPhoto;
							accountMetaRef.current.photoExplicitlySet = true;
							setUserPhotoUrlState(incomingPhoto);
						}
					}
					if (typeof data.termsAccepted === "boolean") accountMetaRef.current.termsAccepted = data.termsAccepted;
					if (typeof data.termsAcceptedAt === "number") accountMetaRef.current.termsAcceptedAt = data.termsAcceptedAt;
					if (typeof data.notificationsEnabled === "boolean") setNotificationsEnabledState(data.notificationsEnabled);
					if (data.tariffs && typeof data.tariffs === "object") setTariffsState(sanitizeTariffs(data.tariffs));
					if (data.simLabels && typeof data.simLabels === "object") setSimLabelsState(sanitizeSimLabels(data.simLabels));
					if (data.calendarPrefs && typeof data.calendarPrefs === "object") setCalendarPrefsState(sanitizeCalendarPrefs(data.calendarPrefs));
					if (data.reminderPrefs && typeof data.reminderPrefs === "object") setReminderPrefsState(sanitizeReminderPrefs(data.reminderPrefs));
					if (data.voiceBundles && typeof data.voiceBundles === "object") setVoiceBundlesState(sanitizeVoiceBundles(data.voiceBundles));
					if (typeof data.callLogSyncEnabled === "boolean") {
						setCallLogSyncEnabledState(data.callLogSyncEnabled);
						stateRef.current = {
							...stateRef.current,
							callLogSyncEnabled: data.callLogSyncEnabled
						};
					}
					setSyncStatus("synced");
					setLastSyncedAt(Date.now());
				}, (error) => {
					if (isFirestoreOfflineError(error)) {
						setSyncStatus("offline");
						return;
					}
					setSyncStatus("error");
					handleFirestoreError(error, OperationType.GET, `users/${uid}`);
				});
			};
			try {
				if (isNavigatorOffline()) {
					resolveWorkspaceReady();
					setSyncStatus("offline");
					attachWorkspaceSnapshotListener();
					return;
				}
				const local = stateRef.current;
				const userSnap = await Promise.race([getDoc(userDocRef), new Promise((_, reject) => window.setTimeout(() => reject(/* @__PURE__ */ new Error("FIRESTORE_GETDOC_TIMEOUT")), 3500))]);
				if (cancelled || myRun !== activeRun) {
					resolveWorkspaceReady();
					return;
				}
				if (!userSnap.exists()) {
					currentOp = OperationType.CREATE;
					currentPath = `users/${uid}`;
					await persistWorkspaceToCloud(user, {
						profileName: local.profileName || user.displayName || "",
						...pendingReg ? {
							phone: pendingReg.phone,
							termsAccepted: pendingReg.termsAccepted,
							termsAcceptedAt: pendingReg.termsAcceptedAt
						} : {}
					});
					await syncUserRegistry(user, local.profileName || user.displayName || "", pendingReg?.phone ?? null);
					if (pendingReg) {
						idbDeleteScoped(uid, "pendingRegistration");
						removeStorageKey(userStorageKey(uid, "pendingRegistration"));
					}
				} else {
					const data = userSnap.data();
					const rawTheme = data.theme;
					const nextTheme = !(Date.now() - lastLocalThemeChangeAtRef.current < 5e3) && themePreferenceRef.current !== "system" && (rawTheme === "dark" || rawTheme === "dark-gray" || rawTheme === "light") ? rawTheme === "light" ? "light" : "dark-gray" : local.theme;
					const cloudSyncedAtMs = data.syncedAt instanceof Timestamp ? data.syncedAt.toMillis() : data.syncedAt && typeof data.syncedAt.toMillis === "function" ? data.syncedAt.toMillis() : 0;
					const localProfileIsNewer = localProfileUpdatedAtRef.current > 0 && localProfileUpdatedAtRef.current > cloudSyncedAtMs + 2e3;
					const nextName = localProfileIsNewer && local.profileName?.trim() ? local.profileName : typeof data.displayName === "string" && data.displayName ? data.displayName : local.profileName || user.displayName || "";
					const nextNotifs = typeof data.notificationsEnabled === "boolean" ? data.notificationsEnabled : local.notificationsEnabled;
					const nextTariffs = data.tariffs && typeof data.tariffs === "object" ? sanitizeTariffs(data.tariffs) : local.tariffs;
					const nextSimLabels = data.simLabels && typeof data.simLabels === "object" ? sanitizeSimLabels(data.simLabels) : local.simLabels;
					const nextCalPrefs = data.calendarPrefs && typeof data.calendarPrefs === "object" ? sanitizeCalendarPrefs(data.calendarPrefs) : local.calendarPrefs;
					const nextRemPrefs = data.reminderPrefs && typeof data.reminderPrefs === "object" ? sanitizeReminderPrefs(data.reminderPrefs) : local.reminderPrefs;
					const nextBundles = data.voiceBundles && typeof data.voiceBundles === "object" ? sanitizeVoiceBundles(data.voiceBundles) : local.voiceBundles;
					const resolvedPhone = pendingReg?.phone ?? (localProfileIsNewer ? accountMetaRef.current.phone : typeof data.phone === "string" && data.phone.trim() ? data.phone.trim() : accountMetaRef.current.phone);
					const resolvedBio = localProfileIsNewer ? local.userBio?.trim() || "" : typeof data.bio === "string" && data.bio.trim() ? data.bio.trim() : local.userBio?.trim() || "";
					const hasCloudPhotoField = Object.prototype.hasOwnProperty.call(data, "photoURL");
					const resolvedPhotoURL = localProfileIsNewer ? accountMetaRef.current.photoURL : hasCloudPhotoField ? typeof data.photoURL === "string" && data.photoURL.trim() ? data.photoURL.trim() : null : accountMetaRef.current.photoExplicitlySet ? local.userPhotoUrl : local.userPhotoUrl ?? user.photoURL ?? null;
					const resolvedTerms = pendingReg?.termsAccepted ?? (typeof data.termsAccepted === "boolean" ? data.termsAccepted : null);
					const resolvedTermsAt = pendingReg?.termsAcceptedAt ?? (typeof data.termsAcceptedAt === "number" ? data.termsAcceptedAt : null);
					const allowedWorkspaceKeys = /* @__PURE__ */ new Set([
						"uid",
						"displayName",
						"email",
						"phone",
						"bio",
						"photoURL",
						"termsAccepted",
						"termsAcceptedAt",
						"theme",
						"notificationsEnabled",
						"tariffs",
						"simLabels",
						"calendarPrefs",
						"reminderPrefs",
						"voiceBundles",
						"callLogSyncEnabled",
						"syncedAt"
					]);
					const existingKeys = Object.keys(data);
					const hasLegacyFields = existingKeys.some((k) => !allowedWorkspaceKeys.has(k));
					userDocDiagRef.current = {
						exists: true,
						hasUid: Object.prototype.hasOwnProperty.call(data, "uid"),
						uidMatches: data.uid === uid,
						emailMatches: typeof data.email === "string" && typeof user.email === "string" && data.email.toLowerCase() === user.email.toLowerCase(),
						existingKeys,
						hasLegacyKeys: hasLegacyFields,
						existingShape: {
							theme: typeof data.theme === "string" ? data.theme : null,
							tariffsKeys: data.tariffs && typeof data.tariffs === "object" ? Object.keys(data.tariffs) : [],
							simLabelsKeys: data.simLabels && typeof data.simLabels === "object" ? Object.keys(data.simLabels) : [],
							calendarPrefsKeys: data.calendarPrefs && typeof data.calendarPrefs === "object" ? Object.keys(data.calendarPrefs) : [],
							reminderKeys: data.reminderPrefs && typeof data.reminderPrefs === "object" ? Object.keys(data.reminderPrefs) : [],
							voiceBundleKeys: data.voiceBundles && typeof data.voiceBundles === "object" ? Object.keys(data.voiceBundles) : [],
							sim1BundleKeys: data.voiceBundles && typeof data.voiceBundles === "object" && data.voiceBundles.sim1 && typeof data.voiceBundles.sim1 === "object" ? Object.keys(data.voiceBundles.sim1) : [],
							sim2BundleKeys: data.voiceBundles && typeof data.voiceBundles === "object" && data.voiceBundles.sim2 && typeof data.voiceBundles.sim2 === "object" ? Object.keys(data.voiceBundles.sim2) : [],
							syncedAtType: data.syncedAt instanceof Timestamp ? "timestamp" : typeof data.syncedAt
						}
					};
					accountMetaRef.current = {
						phone: resolvedPhone,
						bio: resolvedBio || null,
						photoURL: resolvedPhotoURL,
						photoExplicitlySet: hasCloudPhotoField || accountMetaRef.current.photoExplicitlySet,
						termsAccepted: resolvedTerms,
						termsAcceptedAt: resolvedTermsAt
					};
					setUserPhone(resolvedPhone);
					setUserBioState(resolvedBio);
					setUserPhotoUrlState(resolvedPhotoURL);
					if (themePreferenceRef.current !== "system" && Date.now() - lastLocalThemeChangeAtRef.current >= 5e3) setThemePreferenceState(nextTheme);
					if (nextName) setProfileNameState(nextName);
					setNotificationsEnabledState(nextNotifs);
					setTariffsState(nextTariffs);
					setSimLabelsState(nextSimLabels);
					setCalendarPrefsState(nextCalPrefs);
					setReminderPrefsState(nextRemPrefs);
					const nextCallLogSyncEnabled = typeof data.callLogSyncEnabled === "boolean" ? data.callLogSyncEnabled : local.callLogSyncEnabled;
					setVoiceBundlesState(nextBundles);
					setCallLogSyncEnabledState(nextCallLogSyncEnabled);
					stateRef.current = {
						...stateRef.current,
						tariffs: nextTariffs,
						simLabels: nextSimLabels,
						calendarPrefs: nextCalPrefs,
						reminderPrefs: nextRemPrefs,
						voiceBundles: nextBundles,
						callLogSyncEnabled: nextCallLogSyncEnabled,
						theme: themePreferenceRef.current !== "system" && Date.now() - lastLocalThemeChangeAtRef.current >= 5e3 ? nextTheme : stateRef.current.theme,
						profileName: nextName || stateRef.current.profileName,
						userPhotoUrl: resolvedPhotoURL,
						userBio: resolvedBio,
						notificationsEnabled: nextNotifs
					};
					if (Boolean(pendingReg) || hasLegacyFields) {
						currentOp = OperationType.UPDATE;
						currentPath = `users/${uid}`;
						await persistWorkspaceToCloud(user, {
							theme: nextTheme,
							profileName: nextName,
							phone: resolvedPhone,
							bio: resolvedBio || null,
							photoURL: resolvedPhotoURL,
							...typeof resolvedTerms === "boolean" ? { termsAccepted: resolvedTerms } : {},
							termsAcceptedAt: resolvedTermsAt,
							notificationsEnabled: nextNotifs,
							tariffs: nextTariffs,
							simLabels: nextSimLabels,
							calendarPrefs: nextCalPrefs,
							reminderPrefs: nextRemPrefs,
							voiceBundles: nextBundles,
							callLogSyncEnabled: nextCallLogSyncEnabled
						});
					}
					await syncUserRegistry(user, nextName, resolvedPhone, resolvedPhotoURL);
					if (pendingReg) {
						idbDeleteScoped(uid, "pendingRegistration");
						removeStorageKey(userStorageKey(uid, "pendingRegistration"));
					}
				}
				resolveWorkspaceReady();
				if (cancelled || myRun !== activeRun) return;
				attachWorkspaceSnapshotListener();
			} catch (error) {
				resolveWorkspaceReady();
				if (error instanceof Error && error.message === "FIRESTORE_GETDOC_TIMEOUT" || isFirestoreOfflineError(error)) {
					setSyncStatus("offline");
					attachWorkspaceSnapshotListener();
					return;
				}
				setSyncStatus("error");
				if (error instanceof Error && error.message.startsWith("{\"error\":")) throw error;
				handleFirestoreError(error, currentOp, currentPath);
			}
		});
		return () => {
			cancelled = true;
			window.clearTimeout(offlineFastUnblockTimer);
			cleanupListeners();
			unsubAuth();
		};
	}, [
		applySnapshotToState,
		persistWorkspaceToCloud,
		recordDailyActiveClient,
		setCachedSession,
		showNotice,
		syncUserRegistry,
		verifyRefreshKey
	]);
	const refreshNativeAlarmReliability = (0, import_react.useCallback)(async () => {
		const next = await getNativeAlarmReliabilityStatus();
		setNativeAlarmReliability(next);
		return next;
	}, []);
	const refreshNotificationPermission = (0, import_react.useCallback)(async () => {
		if (isNativeCapacitor()) {
			if (!hasNativeNotificationsPlugin()) {
				setNotificationPermission("unsupported");
				return "unsupported";
			}
			const [st] = await Promise.all([getNativeNotificationPermission(), refreshNativeAlarmReliability()]);
			setNotificationPermission(st);
			return st;
		}
		if (typeof window !== "undefined" && "Notification" in window) {
			const p = Notification.permission;
			const mapped = p === "granted" ? "granted" : p === "denied" ? "denied" : "prompt";
			setNotificationPermission(mapped);
			return mapped;
		}
		setNotificationPermission("unsupported");
		return "unsupported";
	}, [refreshNativeAlarmReliability]);
	(0, import_react.useEffect)(() => {
		refreshNotificationPermission();
		const handleVisibilityOrFocus = () => {
			if (typeof document === "undefined" || document.visibilityState === "visible") refreshNotificationPermission();
		};
		window.addEventListener("focus", handleVisibilityOrFocus);
		document.addEventListener("visibilitychange", handleVisibilityOrFocus);
		return () => {
			window.removeEventListener("focus", handleVisibilityOrFocus);
			document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
		};
	}, [refreshNotificationPermission]);
	const requestAlertPermissions = (0, import_react.useCallback)(async () => {
		if (isNativeCapacitor()) {
			if (!hasNativeNotificationsPlugin()) {
				showNotice("Native AppNotifications plugin is missing in this APK build. Rebuild and install the latest APK to enable phone alerts.", "warning");
				setNotificationPermission("unsupported");
				return "unsupported";
			}
			const st = await requestNativeNotificationPermission();
			setNotificationPermission(st);
			if (st === "granted") {
				setNotificationsEnabledState(true);
				const user = auth.currentUser;
				if (user && user.emailVerified) {
					await ensureWorkspaceReady(user.uid);
					persistWorkspaceToCloud(user, { notificationsEnabled: true });
				}
				showNotice("Phone notifications allowed.", "success");
			} else if (st === "denied") showNotice("Notification permission is off. Enable it in Phone Settings -> Apps -> Call Analyzer -> Notifications.", "warning");
			return st;
		}
		if (typeof window !== "undefined" && "Notification" in window) {
			let perm = Notification.permission;
			if (perm === "default") perm = await Notification.requestPermission();
			const mapped = perm === "granted" ? "granted" : perm === "denied" ? "denied" : "prompt";
			setNotificationPermission(mapped);
			if (mapped === "granted") {
				setNotificationsEnabledState(true);
				const user = auth.currentUser;
				if (user && user.emailVerified) {
					await ensureWorkspaceReady(user.uid);
					persistWorkspaceToCloud(user, { notificationsEnabled: true });
				}
				showNotice("Browser alerts allowed.", "success");
			} else if (mapped === "denied") showNotice("Browser notification permission is blocked in browser settings.", "warning");
			return mapped;
		}
		setNotificationPermission("unsupported");
		showNotice("Notifications unavailable here; in-app alerts stay active.");
		return "unsupported";
	}, [
		ensureWorkspaceReady,
		persistWorkspaceToCloud,
		showNotice
	]);
	const deliverSystemNotification = (0, import_react.useCallback)(async (idKey, title, body, meta) => {
		if (isNativeCapacitor()) {
			if (!hasNativeNotificationsPlugin()) return false;
			return showNativeNotification(idKey, title, body, meta);
		}
		if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
			new Notification(title, { body });
			return true;
		}
		return false;
	}, []);
	const sendTestAlertNotification = (0, import_react.useCallback)(async (customBody, delaySeconds = 0, options) => {
		if (!isAdminRef.current) return false;
		if (await requestAlertPermissions() !== "granted") return false;
		const category = options?.category ?? (delaySeconds > 0 ? "schedule" : "other");
		const title = options?.title?.trim() || (delaySeconds > 0 ? "Test Contact" : "Call Analyzer - ETH");
		const body = customBody?.trim() || "Missed call 7 minutes ago · Tap to call back or view details.";
		if (delaySeconds > 0) {
			const triggerAt = Date.now() + Math.round(delaySeconds * 1e3);
			if (isNativeCapacitor() && hasNativeNotificationsPlugin()) {
				if (await scheduleNativeNotification(`test-alert-${triggerAt}`, title, body, triggerAt, {
					category,
					number: "0911000000",
					contactKey: "911000000",
					muteKey: "test-alert"
				})) {
					showNotice(`Test notification scheduled in ${Math.round(delaySeconds)}s — you can close the app to test.`, "success");
					return true;
				}
			}
			window.setTimeout(() => {
				deliverSystemNotification(`test-alert-${triggerAt}`, title, body, {
					category,
					number: "0911000000",
					contactKey: "911000000",
					muteKey: "test-alert"
				});
			}, Math.round(delaySeconds * 1e3));
			showNotice(`Test notification scheduled in ${Math.round(delaySeconds)}s.`, "success");
			return true;
		}
		const sent = await deliverSystemNotification(`test-alert-${Date.now()}`, title, body, {
			category,
			muteKey: "test-alert"
		});
		if (sent) showNotice("Notification sent.", "success");
		else showNotice("Could not display system notification.");
		return sent;
	}, [
		deliverSystemNotification,
		requestAlertPermissions,
		showNotice
	]);
	const isAlertsSnoozedToday = (0, import_react.useMemo)(() => Boolean(alertSnoozedDate && alertSnoozedDate === todayEat), [alertSnoozedDate, todayEat]);
	(0, import_react.useEffect)(() => {
		if (!isNativeCapacitor() || !hasNativeNotificationsPlugin()) return;
		if (!hydratedUid) return;
		let cancelled = false;
		const syncNativeAlarms = async () => {
			const deliveredKeys = await consumeDeliveredNativeNotificationKeys();
			if (cancelled) return;
			const deliveredSet = new Set(deliveredKeys);
			if (deliveredSet.size > 0) {
				deliveredKeys.forEach((k) => {
					if (k.startsWith("morning-summary-") || k.startsWith("daily-holiday-")) nativeDailyDeliveredRef.current.add(k);
				});
				const deliveredAt = Date.now();
				setScheduledCalls((prev) => {
					let changed = false;
					const next = prev.map((item) => {
						if (deliveredSet.has(item.id) && !item.notifiedAt) {
							changed = true;
							return {
								...item,
								notifiedAt: deliveredAt
							};
						}
						return item;
					});
					return changed ? next : prev;
				});
			}
			const mutedSet = new Set(mutedAlertKeys);
			const now = Date.now();
			const activeIds = /* @__PURE__ */ new Set();
			const sigMap = nativeScheduledSigRef.current;
			for (const item of scheduledCalls) {
				const isMuted = mutedSet.has(`sched:${item.id}`) || mutedSet.has(`contact:${getContactKey(item.number)}`);
				if (!(notificationsEnabled && alertTypePrefs.scheduledCalls && item.status === "pending" && !item.notifiedAt && !deliveredSet.has(item.id) && !isMuted && item.scheduledFor > now + 1500)) continue;
				activeIds.add(item.id);
				const title = `Call reminder: ${formatDisplayNameOrPhone(item.name, item.number)}`;
				const body = item.note?.trim() || `Scheduled call to ${item.number}`;
				const sig = `${item.scheduledFor}|${title}|${body}|${nativeAlarmReliability.exactAlarm}`;
				if (sigMap.get(item.id) === sig) continue;
				scheduleNativeNotificationDetailed(item.id, title, body, item.scheduledFor, {
					category: "schedule",
					number: item.number,
					contactKey: getContactKey(item.number),
					eventId: item.id,
					muteKey: `sched:${item.id}`
				}).then((res) => {
					if (!cancelled && res.scheduled) sigMap.set(item.id, sig);
				});
			}
			for (const [id] of Array.from(sigMap.entries())) if (!activeIds.has(id)) {
				sigMap.delete(id);
				const matching = scheduledCalls.find((s) => s.id === id);
				if (!matching || matching.status !== "pending" || !notificationsEnabled || !alertTypePrefs.scheduledCalls) cancelNativeNotification(id);
			}
		};
		syncNativeAlarms();
		const onVisibility = () => {
			if (document.visibilityState === "visible") syncNativeAlarms();
		};
		document.addEventListener("visibilitychange", onVisibility);
		return () => {
			cancelled = true;
			document.removeEventListener("visibilitychange", onVisibility);
		};
	}, [
		hydratedUid,
		scheduledCalls,
		mutedAlertKeys,
		notificationsEnabled,
		alertTypePrefs.scheduledCalls,
		nativeAlarmReliability.exactAlarm
	]);
	(0, import_react.useEffect)(() => {
		const mutedSet = new Set(mutedAlertKeys);
		const nativeMode = isNativeCapacitor() && hasNativeNotificationsPlugin();
		let cancelled = false;
		const checkDue = async () => {
			const now = Date.now();
			const graceMs = nativeMode ? 4e3 : 0;
			const candidates = scheduledCalls.filter((item) => item.status === "pending" && item.scheduledFor + graceMs <= now && !item.notifiedAt);
			if (candidates.length === 0) return;
			let deliveredSet = /* @__PURE__ */ new Set();
			if (nativeMode) {
				const keys = await consumeDeliveredNativeNotificationKeys();
				if (cancelled) return;
				deliveredSet = new Set(keys);
			}
			const updatedItems = candidates.map((item) => ({
				...item,
				notifiedAt: now
			}));
			const updatedMap = new Map(updatedItems.map((i) => [i.id, i]));
			setScheduledCalls((prev) => prev.map((item) => updatedMap.get(item.id) ?? item));
			if (!alertTypePrefs.scheduledCalls || isAlertsSnoozedToday) return;
			const needsDelivery = candidates.filter((item) => !deliveredSet.has(item.id));
			if (needsDelivery.length === 0) return;
			const first = needsDelivery.find((item) => !mutedSet.has(`sched:${item.id}`) && !mutedSet.has(`contact:${getContactKey(item.number)}`));
			if (!first) return;
			const label = formatDisplayNameOrPhone(first.name, first.number);
			showNotice(`Scheduled call reminder: ${label}`);
			if (notificationsEnabled) deliverSystemNotification(first.id, `Call reminder: ${label}`, first.note?.trim() || `Scheduled call to ${first.number}`, {
				category: "schedule",
				number: first.number,
				contactKey: getContactKey(first.number),
				eventId: first.id,
				muteKey: `sched:${first.id}`
			});
		};
		checkDue();
		const timer = setInterval(() => {
			checkDue();
		}, 5e3);
		return () => {
			cancelled = true;
			clearInterval(timer);
		};
	}, [
		scheduledCalls,
		mutedAlertKeys,
		notificationsEnabled,
		alertTypePrefs.scheduledCalls,
		isAlertsSnoozedToday,
		showNotice,
		deliverSystemNotification
	]);
	(0, import_react.useEffect)(() => {
		if (!authUser?.emailVerified || !hydratedUid || hydratedUid !== authUser.uid) return;
		if (!notificationsEnabled || isWithinQuietHours(reminderPrefs) || isAlertsSnoozedToday) return;
		const uid = authUser.uid;
		let effectCancelled = false;
		const now = /* @__PURE__ */ new Date();
		const todayDateEat = toEatDateString(now.getTime());
		const dailySuffix = `dailyAlerts.${todayDateEat}`;
		const cacheKey = `${uid}:${todayDateEat}`;
		const runDailyAlerts = async () => {
			const stored = await getScopedWithLegacyMigration(uid, dailySuffix, []);
			if (effectCancelled || auth.currentUser?.uid !== uid || hydratedUidRef.current !== uid) return;
			const cachedSet = dailyAlertCacheRef.current?.key === cacheKey ? dailyAlertCacheRef.current.ids : null;
			const alreadySent = /* @__PURE__ */ new Set([...Array.isArray(stored) ? stored : [], ...cachedSet ? Array.from(cachedSet) : []]);
			const mutedSet = new Set(mutedAlertKeys);
			const newlySent = [];
			if (alertTypePrefs.birthdays) {
				const todaysEvents = getUpcomingContactEvents(contacts, calls, 0).filter((e) => e.isToday);
				for (const evt of todaysEvents.slice(0, 2)) {
					const muteKey = `bday:${evt.contactKey}`;
					const idKey = `daily-bday-${evt.id}-${todayDateEat}`;
					if (mutedSet.has(muteKey) || alreadySent.has(idKey)) continue;
					newlySent.push(idKey);
					const wishText = buildBirthdayWish(evt.name, evt.title, evt.tag, calendarPrefs.defaultLang);
					deliverSystemNotification(idKey, `${evt.title} today: ${evt.name}`, `Send a birthday wish or call ${evt.name} today.`, {
						category: "birthday",
						number: evt.number,
						contactKey: evt.contactKey,
						eventId: evt.id,
						muteKey,
						wishText,
						occasionType: "birthday",
						occasionKey: evt.id
					});
				}
			}
			if (alertTypePrefs.quietContacts) {
				const quiet = quietContacts(calls, now, reminderPrefs.quietContactDays);
				const nowMs = now.getTime();
				const topQuiet = quiet.find((q) => {
					const key = getContactKey(q.number);
					const snoozedUntil = stateRef.current.snoozedQuietUntil[key] ?? 0;
					return !mutedSet.has(`quiet:${key}`) && snoozedUntil <= nowMs;
				});
				if (topQuiet) {
					const cKey = getContactKey(topQuiet.number);
					const muteKey = `quiet:${cKey}`;
					const idKey = `daily-quiet-${cKey}-${todayDateEat}`;
					if (!alreadySent.has(idKey)) {
						newlySent.push(idKey);
						const quietLabel = formatDisplayNameOrPhone(topQuiet.name, topQuiet.number);
						deliverSystemNotification(idKey, `Check in with ${quietLabel}`, quietMessage(topQuiet), {
							category: "reconnect",
							number: topQuiet.number,
							contactKey: cKey,
							muteKey,
							occasionType: "reconnect",
							occasionKey: `reconnect:${cKey}`
						});
					}
				}
			}
			if (newlySent.length > 0) {
				const merged = Array.from(/* @__PURE__ */ new Set([...alreadySent, ...newlySent]));
				dailyAlertCacheRef.current = {
					key: cacheKey,
					ids: new Set(merged)
				};
				await idbSetScoped(uid, dailySuffix, merged);
			}
		};
		runDailyAlerts();
		return () => {
			effectCancelled = true;
		};
	}, [
		authUser,
		hydratedUid,
		calls,
		contacts,
		calendarPrefs.defaultLang,
		mutedAlertKeys,
		notificationsEnabled,
		reminderPrefs,
		alertTypePrefs,
		isAlertsSnoozedToday,
		deliverSystemNotification
	]);
	const runWithResumeLockSuppressed = (0, import_react.useCallback)(async (fn) => {
		internalNativeDialogDepthRef.current += 1;
		try {
			return await fn();
		} finally {
			internalNativeDialogDepthRef.current = Math.max(0, internalNativeDialogDepthRef.current - 1);
			lastInternalDialogClosedAtRef.current = Date.now();
			backgroundedAtRef.current = null;
		}
	}, []);
	const signInWithGoogle = (0, import_react.useCallback)(async () => {
		try {
			if (isNativeCapacitor()) {
				if (!hasNativeGoogleAuth()) {
					const msg = "Google Sign-In is not enabled in this Android APK yet. Use Email Login or Create Account below.";
					showNotice(msg);
					return {
						ok: false,
						error: msg
					};
				}
				const nativeCred = await runWithResumeLockSuppressed(() => runNativeGoogleSignIn());
				if (!nativeCred.idToken && !nativeCred.accessToken) {
					const msg = "Google Sign-In returned no ID token. Confirm google-services.json includes Web OAuth Client (client_type: 3) and try again.";
					showNotice(msg);
					return {
						ok: false,
						error: msg
					};
				}
				const credential = GoogleAuthProvider.credential(nativeCred.idToken, nativeCred.accessToken);
				const res = await signInWithCredential(auth, credential);
				setIsGuest(false);
				setAuthPromptMode("closed");
				setAuthPromptReason(null);
				showNotice(`Signed in as ${res.user.displayName || res.user.email || "Google user"}.`);
				return { ok: true };
			}
			const res = await signInWithGooglePopupSync();
			setIsGuest(false);
			setAuthPromptMode("closed");
			setAuthPromptReason(null);
			showNotice(`Signed in as ${res.user.displayName || res.user.email || "Google user"}.`);
			return { ok: true };
		} catch (error) {
			const code = error?.code ?? "";
			const rawMsg = error instanceof Error ? error.message : typeof error === "string" ? error : String(error?.message ?? "");
			const lower = `${code} ${rawMsg}`.toLowerCase();
			if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request" || lower.includes("12501") || lower.includes("cancel")) {
				showNotice("Sign-in cancelled.");
				return {
					ok: false,
					error: "Sign-in was cancelled."
				};
			}
			if (code === "auth/popup-blocked") {
				const msg = "Your browser blocked the Google sign-in popup (auth/popup-blocked). Allow popups for this site in your browser settings/address bar and tap Continue with Google again.";
				showNotice(msg);
				return {
					ok: false,
					error: msg
				};
			}
			if (code === "auth/operation-not-supported-in-this-environment") {
				const msg = "Google Sign-In is not supported in this browser mode (auth/operation-not-supported-in-this-environment). Open the site in Chrome or Safari, or use Email Login below.";
				showNotice(msg);
				return {
					ok: false,
					error: msg
				};
			}
			if (code === "auth/unauthorized-domain") {
				const msg = "This domain is not authorized for Google Sign-In. Add it in Firebase Auth or sign in with Email below.";
				showNotice(msg);
				return {
					ok: false,
					error: msg
				};
			}
			if (code === "auth/network-request-failed" || lower.includes("network")) {
				const msg = "Network error during Google Sign-In. Check your Wi-Fi or mobile data and try again.";
				showNotice(msg);
				return {
					ok: false,
					error: msg
				};
			}
			if (isNativeCapacitor() && (lower.includes("10:") || lower.includes("12500") || lower.includes("developer"))) {
				const msg = "Google Sign-In is missing your Android SHA-1 or google-services.json setup in Firebase Console.";
				showNotice(msg);
				return {
					ok: false,
					error: msg
				};
			}
			const msg = `Could not complete Google Sign-In${isNativeCapacitor() && rawMsg ? ` (${rawMsg.slice(0, 120)})` : code ? ` (${String(code)})` : ""}. Please try Email Login below.`;
			showNotice(msg);
			return {
				ok: false,
				error: msg
			};
		}
	}, [runWithResumeLockSuppressed, showNotice]);
	const signInWithEmail = (0, import_react.useCallback)(async (email, password) => {
		const cleanEmail = email.trim();
		if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return {
			ok: false,
			error: "Enter a valid email address."
		};
		if (!password) return {
			ok: false,
			error: "Enter your password."
		};
		try {
			const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
			lastPasswordCredRef.current = {
				uid: cred.user.uid,
				email: cleanEmail,
				password
			};
			setIsGuest(false);
			setAuthPromptMode("closed");
			setAuthPromptReason(null);
			if (cred.user.emailVerified) showNotice(`Signed in as ${cred.user.email || "user"}.`);
			else showNotice("Verify your email address to unlock your cloud workspace.");
			return { ok: true };
		} catch (error) {
			const msg = mapFirebaseAuthError(error, "Could not sign in with email and password.");
			showNotice(msg);
			return {
				ok: false,
				error: msg
			};
		}
	}, [showNotice]);
	const createAccountWithEmail = (0, import_react.useCallback)(async (input) => {
		const cleanEmail = input.email.trim();
		const cleanPhone = input.phone.trim();
		if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return {
			ok: false,
			error: "Enter a valid email address."
		};
		if (cleanPhone.replace(/\D/g, "").length < 7) return {
			ok: false,
			error: "Enter a valid phone number."
		};
		if (input.password.length < 6) return {
			ok: false,
			error: "Password must be at least 6 characters."
		};
		if (input.password !== input.confirmPassword) return {
			ok: false,
			error: "Password and confirm password do not match."
		};
		if (!input.agreedToTerms) return {
			ok: false,
			error: "Please agree to the privacy terms before creating an account."
		};
		try {
			setIsGuest(false);
			applySnapshotToState(createEmptySnapshot());
			const cred = await createUserWithEmailAndPassword(auth, cleanEmail, input.password);
			await idbClearUser(cred.user.uid);
			clearLegacyUserLocalStorage(cred.user.uid);
			const pending = {
				phone: clampStr(cleanPhone, 40),
				termsAccepted: true,
				termsAcceptedAt: Date.now()
			};
			await idbSetScoped(cred.user.uid, "pendingRegistration", pending);
			try {
				await sendEmailVerification(cred.user);
				showNotice("Account created! Verification email sent.");
			} catch {
				showNotice("Account created! Tap Resend email if you did not receive verification.");
			}
			return { ok: true };
		} catch (error) {
			const msg = mapFirebaseAuthError(error, "Could not create your account right now.");
			showNotice(msg);
			return {
				ok: false,
				error: msg
			};
		}
	}, [applySnapshotToState, showNotice]);
	const resendVerificationEmail = (0, import_react.useCallback)(async () => {
		const current = auth.currentUser;
		if (!current) return {
			ok: false,
			error: "No pending account found."
		};
		try {
			await sendEmailVerification(current);
			showNotice(`Verification email resent to ${current.email ?? "your inbox"}.`);
			return { ok: true };
		} catch (error) {
			const msg = mapFirebaseAuthError(error, "Could not resend verification email right now.");
			showNotice(msg);
			return {
				ok: false,
				error: msg
			};
		}
	}, [showNotice]);
	const checkEmailVerification = (0, import_react.useCallback)(async () => {
		const current = auth.currentUser;
		if (!current) return false;
		try {
			await current.reload();
			if (current.emailVerified) {
				await current.getIdToken(true);
				setVerifyRefreshKey((k) => k + 1);
				showNotice("Email verified! Opening your private workspace...");
				return true;
			}
			showNotice("Not verified yet. Open the verification link in your email inbox.");
			return false;
		} catch {
			showNotice("Could not check verification status right now.");
			return false;
		}
	}, [showNotice]);
	const sendPasswordReset = (0, import_react.useCallback)(async (email) => {
		const cleanEmail = email.trim();
		if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return {
			ok: false,
			error: "Enter your account email first to send a reset link."
		};
		try {
			await sendPasswordResetEmail(auth, cleanEmail);
			showNotice(`Password reset link sent to ${cleanEmail}.`);
			return { ok: true };
		} catch (error) {
			const msg = mapFirebaseAuthError(error, "Could not send password reset email.");
			showNotice(msg);
			return {
				ok: false,
				error: msg
			};
		}
	}, [showNotice]);
	const signOutAccount = (0, import_react.useCallback)(async () => {
		try {
			const keepSilentGoogle = Boolean(biometricStatusRef.current?.hasSavedLogin) && biometricStatusRef.current?.savedProvider === "google";
			lastPasswordCredRef.current = null;
			lastPushedCallsFingerprintRef.current = "";
			resetCloudCallBatchCache();
			setCallLogCloudSyncProgress(null);
			preHydratedRef.current = null;
			writeSessionHintStorage(false);
			setCachedSession(null);
			hydratedUidRef.current = null;
			setHydratedUid(null);
			workspaceReadyRef.current = null;
			setIsAdmin(false);
			setIsLocked(false);
			setPinLockoutUntil(0);
			backgroundedAtRef.current = null;
			accountMetaRef.current = {
				phone: null,
				bio: null,
				photoURL: null,
				photoExplicitlySet: false,
				termsAccepted: null,
				termsAcceptedAt: null
			};
			localProfileUpdatedAtRef.current = 0;
			setUserPhone(null);
			setUserPhotoUrlState(null);
			setUserBioState("");
			setIsGuest(false);
			setAuthPromptMode("closed");
			setAuthPromptReason(null);
			if (auth.currentUser) await signOut(auth);
			else setAuthUser(null);
			if (!keepSilentGoogle) await runNativeSignOut();
			if (hasNativeBiometricPlugin()) {
				const nextBio = await getNativeBiometricStatus(null);
				biometricStatusRef.current = nextBio;
				setBiometricStatus(nextBio);
			}
			dailyAlertCacheRef.current = null;
			clearLegacyUnscopedKeys();
			applySnapshotToState(createEmptySnapshot());
			setLastSyncedAt(null);
			setSyncStatus("signed-out");
			showNotice("Signed out. Your local data stays saved on this device for when you sign back in.");
		} catch {
			showNotice("Could not sign out right now.");
		}
	}, [
		applySnapshotToState,
		setCachedSession,
		showNotice
	]);
	const deleteAllLocalData = (0, import_react.useCallback)(async () => {
		const uid = requireLocalAccountUid();
		if (!uid) return;
		try {
			await clearUserScopedStorage(uid);
			dailyAlertCacheRef.current = null;
			setSessionNewCallIdsList([]);
			setPinLockoutUntil(0);
			applySnapshotToState(createEmptySnapshot());
			showNotice("All local data on this device has been deleted.", "warning");
		} catch {
			showNotice("Could not delete local data right now.", "warning");
		}
	}, [
		applySnapshotToState,
		requireLocalAccountUid,
		showNotice
	]);
	const syncNow = (0, import_react.useCallback)(async (options) => {
		const user = requireSignedInUser();
		if (!user) return false;
		const silent = Boolean(options?.silent);
		let synced = false;
		try {
			synced = await persistWorkspaceToCloud(user, void 0, { silentOnPermissionDenied: true });
		} catch {
			synced = false;
		}
		let registrySynced = false;
		try {
			await syncUserRegistry(user, stateRef.current.profileName || user.displayName || "", accountMetaRef.current.phone, accountMetaRef.current.photoURL, accountMetaRef.current.bio);
			registrySynced = true;
		} catch {
			registrySynced = false;
		}
		if (!synced && !registrySynced) {
			setSyncStatus("offline");
			if (!silent) showNotice("You are offline. Settings remain saved locally on this device.", "warning");
			return false;
		}
		setSyncStatus("synced");
		if (!silent) showNotice(stateRef.current.callLogSyncEnabled ? "Account & call log cloud sync up to date." : "Account settings synced. Calls & contacts stay local on this device.", "success");
		return true;
	}, [
		persistWorkspaceToCloud,
		requireSignedInUser,
		showNotice,
		syncUserRegistry
	]);
	const mapRegisteredUserDoc = (0, import_react.useCallback)((id, raw) => {
		const toMs = (val) => {
			if (val instanceof Timestamp) return val.toMillis();
			if (val && typeof val.toMillis === "function") return val.toMillis();
			return typeof val === "number" ? val : Date.now();
		};
		return {
			uid: String(raw.uid || id),
			displayName: typeof raw.displayName === "string" ? raw.displayName : "",
			email: typeof raw.email === "string" ? raw.email : "",
			phone: typeof raw.phone === "string" ? raw.phone : null,
			authProvider: raw.authProvider === "google" || raw.authProvider === "password" ? raw.authProvider : null,
			photoURL: typeof raw.photoURL === "string" ? raw.photoURL : null,
			registeredAtMs: toMs(raw.registeredAt),
			lastActiveAtMs: toMs(raw.lastActiveAt),
			todayActiveSeconds: typeof raw.todayActiveSeconds === "number" && Number.isFinite(raw.todayActiveSeconds) ? Math.max(0, Math.round(raw.todayActiveSeconds)) : 0,
			totalActiveSeconds: typeof raw.totalActiveSeconds === "number" && Number.isFinite(raw.totalActiveSeconds) ? Math.max(0, Math.round(raw.totalActiveSeconds)) : 0,
			activeDateEat: typeof raw.activeDateEat === "string" ? raw.activeDateEat : null,
			appVersion: typeof raw.appVersion === "string" ? raw.appVersion : null,
			platform: raw.platform === "android" || raw.platform === "web" ? raw.platform : null
		};
	}, []);
	const fetchRegisteredUsers = (0, import_react.useCallback)(async () => {
		const user = auth.currentUser;
		if (!user || !user.emailVerified || !isAdminRef.current) return [];
		const path = "userRegistry";
		try {
			return (await getDocsFromServer(collection(db, "userRegistry")).catch(() => getDocs(collection(db, "userRegistry")))).docs.map((d) => mapRegisteredUserDoc(d.id, d.data())).sort((a, b) => b.lastActiveAtMs - a.lastActiveAtMs || b.registeredAtMs - a.registeredAtMs);
		} catch (error) {
			if (isFirestoreOfflineError(error)) throw new Error("Offline — connect to the internet to load registered users.");
			handleFirestoreError(error, OperationType.LIST, path);
		}
	}, [mapRegisteredUserDoc]);
	const subscribeRegisteredUsers = (0, import_react.useCallback)((onUsers, onError) => {
		const user = auth.currentUser;
		if (!user || !user.emailVerified || !isAdminRef.current) return () => {};
		return onSnapshot(collection(db, "userRegistry"), (snap) => {
			onUsers(snap.docs.map((d) => mapRegisteredUserDoc(d.id, d.data())).sort((a, b) => b.lastActiveAtMs - a.lastActiveAtMs || b.registeredAtMs - a.registeredAtMs));
		}, (error) => {
			if (isFirestoreOfflineError(error)) return;
			onError?.(error);
		});
	}, [mapRegisteredUserDoc]);
	const mapDailyActiveDoc = (0, import_react.useCallback)((id, raw) => {
		const toMs = (val) => {
			if (val instanceof Timestamp) return val.toMillis();
			if (val && typeof val.toMillis === "function") return val.toMillis();
			return typeof val === "number" ? val : 0;
		};
		return {
			id,
			uid: typeof raw.uid === "string" ? raw.uid : "",
			date: typeof raw.date === "string" ? raw.date : "",
			openedAtMs: toMs(raw.openedAt)
		};
	}, []);
	const fetchDailyActiveRecords = (0, import_react.useCallback)(async () => {
		const user = auth.currentUser;
		if (!user || !user.emailVerified || !isAdminRef.current) return [];
		const path = "dailyActive";
		try {
			return (await getDocsFromServer(collection(db, "dailyActive")).catch(() => getDocs(collection(db, "dailyActive")))).docs.map((d) => mapDailyActiveDoc(d.id, d.data())).filter((item) => Boolean(item.uid) && /^\d{4}-\d{2}-\d{2}$/.test(item.date)).sort((a, b) => b.date.localeCompare(a.date) || b.openedAtMs - a.openedAtMs);
		} catch (error) {
			if (isFirestoreOfflineError(error)) throw new Error("Offline — connect to the internet to load daily active stats.");
			handleFirestoreError(error, OperationType.LIST, path);
		}
	}, [mapDailyActiveDoc]);
	const subscribeDailyActiveRecords = (0, import_react.useCallback)((onRecords, onError) => {
		const user = auth.currentUser;
		if (!user || !user.emailVerified || !isAdminRef.current) return () => {};
		return onSnapshot(collection(db, "dailyActive"), (snap) => {
			onRecords(snap.docs.map((d) => mapDailyActiveDoc(d.id, d.data())).filter((item) => Boolean(item.uid) && /^\d{4}-\d{2}-\d{2}$/.test(item.date)).sort((a, b) => b.date.localeCompare(a.date) || b.openedAtMs - a.openedAtMs));
		}, (error) => {
			if (isFirestoreOfflineError(error)) return;
			onError?.(error);
		});
	}, [mapDailyActiveDoc]);
	const [activeBroadcasts, setActiveBroadcasts] = (0, import_react.useState)([]);
	const activeBroadcastsRef = (0, import_react.useRef)([]);
	activeBroadcastsRef.current = activeBroadcasts;
	const [dismissedBroadcastIds, setDismissedBroadcastIds] = (0, import_react.useState)([]);
	const dismissedBroadcastIdsRef = (0, import_react.useRef)([]);
	dismissedBroadcastIdsRef.current = dismissedBroadcastIds;
	const pushPopNotification = (0, import_react.useCallback)((item) => {
		const entry = {
			...item,
			createdAtMs: Date.now()
		};
		setPopNotifications((prev) => {
			return [...prev.filter((p) => p.id !== entry.id).slice(-4), entry];
		});
	}, []);
	const dismissPopNotification = (0, import_react.useCallback)((id) => {
		setPopNotifications((prev) => prev.filter((p) => p.id !== id));
	}, []);
	(0, import_react.useEffect)(() => {
		if (!isNativeCapacitor() || !hasNativeNotificationsPlugin()) return;
		if (!hydratedUid) return;
		updateNativeMorningSummarySettings({
			enabled: notificationsEnabled && alertTypePrefs.morningSummary !== false,
			hour: clampMorningSummaryHour(alertTypePrefs.morningSummaryHour),
			sim1RatePerMin: tariffs.sim1RatePerMin,
			sim2RatePerMin: tariffs.sim2RatePerMin,
			billingMode: tariffs.billingMode,
			lang: calendarPrefs.defaultLang
		});
	}, [
		hydratedUid,
		notificationsEnabled,
		alertTypePrefs.morningSummary,
		alertTypePrefs.morningSummaryHour,
		tariffs.sim1RatePerMin,
		tariffs.sim2RatePerMin,
		tariffs.billingMode,
		calendarPrefs.defaultLang
	]);
	(0, import_react.useEffect)(() => {
		if (!isNativeCapacitor() || !hasNativeNotificationsPlugin()) return;
		if (!hydratedUid) return;
		let cancelled = false;
		const syncNativeHolidayAlarms = async () => {
			const sigMap = nativeHolidaySigRef.current;
			const activeIds = /* @__PURE__ */ new Set();
			const now = /* @__PURE__ */ new Date();
			const nowMs = now.getTime();
			const mutedSet = new Set(mutedAlertKeys);
			const userName = profileName || authUser?.displayName || "";
			const morningHour = clampMorningSummaryHour(alertTypePrefs.morningSummaryHour);
			if (notificationsEnabled && alertTypePrefs.holidays) {
				const upcomingHolidays = getHolidaysInGregorianYearOrUpcoming(now, 90, calendarPrefs.defaultLang);
				for (const holiday of upcomingHolidays) {
					const muteKey = `holiday:${holiday.key}`;
					if (mutedSet.has(muteKey)) continue;
					const triggerAtMs = computeHolidayMorningTriggerMs(holiday.gregorian, morningHour);
					if (triggerAtMs <= nowMs + 5e3) continue;
					const dateYmd = toLocalYmd(new Date(holiday.gregorian.year, holiday.gregorian.month - 1, holiday.gregorian.day));
					const idKey = `daily-holiday-${holiday.key}-${dateYmd}`;
					activeIds.add(idKey);
					const greeting = buildHolidayUserGreeting(holiday, userName, calendarPrefs.defaultLang);
					const sig = `${triggerAtMs}|${greeting.title}|${greeting.body}`;
					if (sigMap.get(idKey) === sig) continue;
					const scheduled = await scheduleNativeNotification(idKey, greeting.title, greeting.body, triggerAtMs, {
						category: "holiday",
						eventId: holiday.key,
						muteKey,
						wishText: buildHolidayWish(holiday.name, "friend", void 0, calendarPrefs.defaultLang),
						occasionType: "holiday",
						occasionKey: holiday.key
					});
					if (cancelled) return;
					if (scheduled) sigMap.set(idKey, sig);
				}
			}
			for (const idKey of Array.from(sigMap.keys())) if (!activeIds.has(idKey)) {
				await cancelNativeNotification(idKey);
				sigMap.delete(idKey);
			}
		};
		syncNativeHolidayAlarms();
		return () => {
			cancelled = true;
		};
	}, [
		hydratedUid,
		notificationsEnabled,
		alertTypePrefs.holidays,
		alertTypePrefs.morningSummaryHour,
		calendarPrefs.defaultLang,
		mutedAlertKeys,
		profileName,
		authUser?.displayName
	]);
	(0, import_react.useEffect)(() => {
		const scopeUid = authUser?.emailVerified && hydratedUid === authUser.uid ? authUser.uid : isGuest && hydratedUid === "guest" ? "guest" : null;
		if (!scopeUid) return;
		if (!notificationsEnabled || isWithinQuietHours(reminderPrefs) || isAlertsSnoozedToday) return;
		let effectCancelled = false;
		let morningTimerId = null;
		const now = /* @__PURE__ */ new Date();
		const todayDateEat = toEatDateString(now.getTime());
		const todayLocal = toLocalYmd(now);
		const dailySuffix = `dailyAlerts.${todayDateEat}`;
		const cacheKey = `${scopeUid}:${todayDateEat}`;
		const markIdsDelivered = async (existing, newlyAdded) => {
			if (newlyAdded.length === 0) return;
			const merged = Array.from(/* @__PURE__ */ new Set([...existing, ...newlyAdded]));
			dailyAlertCacheRef.current = {
				key: cacheKey,
				ids: new Set(merged)
			};
			if (scopeUid === "guest") try {
				localStorage.setItem(`guest.${dailySuffix}`, JSON.stringify(merged));
			} catch {}
			else await idbSetScoped(scopeUid, dailySuffix, merged);
		};
		const runHolidayAndMorningDigest = async () => {
			let stored = [];
			if (scopeUid === "guest") try {
				const raw = localStorage.getItem(`guest.${dailySuffix}`);
				const parsed = raw ? JSON.parse(raw) : [];
				stored = Array.isArray(parsed) ? parsed : [];
			} catch {
				stored = [];
			}
			else stored = await getScopedWithLegacyMigration(scopeUid, dailySuffix, []);
			if (effectCancelled || hydratedUidRef.current !== scopeUid) return;
			const cachedSet = dailyAlertCacheRef.current?.key === cacheKey ? dailyAlertCacheRef.current.ids : null;
			const alreadySent = /* @__PURE__ */ new Set([
				...Array.isArray(stored) ? stored : [],
				...cachedSet ? Array.from(cachedSet) : [],
				...Array.from(nativeDailyDeliveredRef.current)
			]);
			const mutedSet = new Set(mutedAlertKeys);
			const newlySent = [];
			const userName = profileName || authUser?.displayName || "";
			if (alertTypePrefs.holidays) {
				const todaysHoliday = getHolidaysInGregorianYearOrUpcoming(now, 0, calendarPrefs.defaultLang).find((h) => h.isToday);
				if (todaysHoliday) {
					const muteKey = `holiday:${todaysHoliday.key}`;
					const eatIdKey = `daily-holiday-${todaysHoliday.key}-${todayDateEat}`;
					const localIdKey = `daily-holiday-${todaysHoliday.key}-${todayLocal}`;
					if (!mutedSet.has(muteKey) && !alreadySent.has(eatIdKey) && !alreadySent.has(localIdKey)) {
						const greeting = buildHolidayUserGreeting(todaysHoliday, userName, calendarPrefs.defaultLang);
						newlySent.push(eatIdKey, localIdKey);
						alreadySent.add(eatIdKey);
						alreadySent.add(localIdKey);
						pushPopNotification({
							id: eatIdKey,
							kind: "holiday",
							title: greeting.title,
							body: greeting.body,
							badgeLabel: greeting.badgeLabel,
							actionLabel: greeting.actionLabel,
							holidayKey: todaysHoliday.key
						});
						deliverSystemNotification(eatIdKey, greeting.title, greeting.body, {
							category: "holiday",
							eventId: todaysHoliday.key,
							muteKey,
							wishText: buildHolidayWish(todaysHoliday.name, "friend", void 0, calendarPrefs.defaultLang),
							occasionType: "holiday",
							occasionKey: todaysHoliday.key
						});
					}
				}
			}
			if (newlySent.length > 0) await markIdsDelivered(alreadySent, newlySent);
			if (alertTypePrefs.morningSummary !== false) {
				const summaryIdKey = `morning-summary-${todayLocal}`;
				if (!alreadySent.has(summaryIdKey)) {
					const targetHour = clampMorningSummaryHour(alertTypePrefs.morningSummaryHour);
					const targetMs = new Date(now.getFullYear(), now.getMonth(), now.getDate(), targetHour, 0, 0, 0).getTime();
					const triggerMorningSummary = async () => {
						if (effectCancelled || hydratedUidRef.current !== scopeUid) return;
						if (alreadySent.has(summaryIdKey) || nativeDailyDeliveredRef.current.has(summaryIdKey)) return;
						if (isWithinQuietHours(stateRef.current.reminderPrefs)) return;
						const summary = buildYesterdayCallSummary(stateRef.current.calls, stateRef.current.tariffs, calendarPrefs.defaultLang, /* @__PURE__ */ new Date());
						if (!summary) return;
						alreadySent.add(summaryIdKey);
						nativeDailyDeliveredRef.current.add(summaryIdKey);
						if (!await deliverSystemNotification(summaryIdKey, summary.title, summary.body, { category: "summary" })) pushPopNotification({
							id: summaryIdKey,
							kind: "morning-summary",
							title: summary.title,
							body: summary.body,
							badgeLabel: summary.badgeLabel,
							actionLabel: summary.actionLabel
						});
						await markIdsDelivered(alreadySent, [summaryIdKey]);
					};
					const remainingMs = targetMs - Date.now();
					if (remainingMs <= 0) await triggerMorningSummary();
					else morningTimerId = window.setTimeout(() => {
						triggerMorningSummary();
					}, remainingMs);
				}
			}
		};
		runHolidayAndMorningDigest();
		return () => {
			effectCancelled = true;
			if (morningTimerId !== null) window.clearTimeout(morningTimerId);
		};
	}, [
		authUser,
		isGuest,
		hydratedUid,
		calls.length,
		tariffs,
		profileName,
		calendarPrefs.defaultLang,
		mutedAlertKeys,
		notificationsEnabled,
		reminderPrefs,
		alertTypePrefs.holidays,
		alertTypePrefs.morningSummary,
		alertTypePrefs.morningSummaryHour,
		isAlertsSnoozedToday,
		deliverSystemNotification,
		pushPopNotification
	]);
	(0, import_react.useEffect)(() => {
		const scopeKey = `${DISMISSED_BROADCASTS_PREFIX}${authUser?.uid ?? "guest"}`;
		try {
			const raw = localStorage.getItem(scopeKey);
			if (raw) {
				const parsed = JSON.parse(raw);
				if (Array.isArray(parsed)) {
					setDismissedBroadcastIds(parsed.filter((item) => typeof item === "string"));
					return;
				}
			}
		} catch {}
		setDismissedBroadcastIds([]);
	}, [authUser?.uid]);
	const dismissBroadcast = (0, import_react.useCallback)((id) => {
		if (!id) return;
		const scopeKey = `${DISMISSED_BROADCASTS_PREFIX}${authUser?.uid ?? "guest"}`;
		setDismissedBroadcastIds((prev) => {
			if (prev.includes(id)) return prev;
			const next = [...prev, id].slice(-100);
			try {
				localStorage.setItem(scopeKey, JSON.stringify(next));
			} catch {}
			return next;
		});
		dismissPopNotification(`bcast-pop-${id}`);
	}, [authUser?.uid, dismissPopNotification]);
	const parseBroadcastDoc = (0, import_react.useCallback)((docId, raw) => {
		const toMs = (val) => {
			if (val instanceof Timestamp) return val.toMillis();
			if (val && typeof val.toMillis === "function") return val.toMillis();
			return typeof val === "number" ? val : Date.now();
		};
		const kind = raw.kind === "update" || raw.kind === "announcement" || raw.kind === "tip" || raw.kind === "urgent" ? raw.kind : "announcement";
		const displayMode = raw.displayMode === "popup" || raw.displayMode === "ticker" || raw.displayMode === "ribbon" ? raw.displayMode : "banner";
		const audience = raw.audience === "android" || raw.audience === "web" ? raw.audience : "all";
		return {
			id: typeof raw.id === "string" && raw.id ? raw.id : docId,
			title: typeof raw.title === "string" ? raw.title : "",
			message: typeof raw.message === "string" ? raw.message : "",
			kind,
			displayMode,
			audience,
			actionLabel: typeof raw.actionLabel === "string" ? raw.actionLabel : null,
			actionUrl: typeof raw.actionUrl === "string" ? raw.actionUrl : null,
			active: Boolean(raw.active),
			createdBy: typeof raw.createdBy === "string" ? raw.createdBy : "",
			createdAtMs: toMs(raw.createdAt),
			updatedAtMs: toMs(raw.updatedAt)
		};
	}, []);
	const notifyNewBroadcasts = (0, import_react.useCallback)((uid, items) => {
		if (items.length === 0) return;
		const seenKey = `${SEEN_BROADCAST_POPS_PREFIX}${uid}`;
		let seenIds = [];
		try {
			const raw = localStorage.getItem(seenKey);
			const parsed = raw ? JSON.parse(raw) : [];
			if (Array.isArray(parsed)) seenIds = parsed.filter((x) => typeof x === "string");
		} catch {
			seenIds = [];
		}
		const seenSet = new Set(seenIds);
		const dismissedSet = new Set(dismissedBroadcastIdsRef.current);
		const fresh = items.filter((b) => !seenSet.has(b.id) && !dismissedSet.has(b.id));
		if (fresh.length === 0) return;
		const updatedSeen = [...seenSet, ...fresh.map((b) => b.id)].slice(-120);
		try {
			localStorage.setItem(seenKey, JSON.stringify(updatedSeen));
		} catch {}
		const newest = fresh[0];
		if (!newest) return;
		if (newest.displayMode === "banner" || newest.displayMode === "ticker" || newest.displayMode === "ribbon") {
			const badgeLabel = newest.kind === "update" ? "App Update" : newest.kind === "tip" ? "Tip" : newest.kind === "urgent" ? "Important" : "Announcement";
			pushPopNotification({
				id: `bcast-pop-${newest.id}`,
				kind: "broadcast",
				title: newest.title,
				body: newest.message,
				badgeLabel,
				actionLabel: newest.actionLabel?.trim() || "Got it",
				broadcastId: newest.id,
				broadcastKind: newest.kind
			});
		}
		if (stateRef.current.notificationsEnabled) deliverSystemNotification(`broadcast-${newest.id}`, newest.title, newest.message, { category: newest.kind === "update" ? "update" : "broadcast" });
	}, [deliverSystemNotification, pushPopNotification]);
	const applyBroadcastSnapshot = (0, import_react.useCallback)((uid, docs) => {
		const platform = isNativeCapacitor() ? "android" : "web";
		const items = docs.map((d) => parseBroadcastDoc(d.id, d.data())).filter((b) => b.active && (b.audience === "all" || b.audience === platform)).sort((a, b) => b.createdAtMs - a.createdAtMs);
		activeBroadcastsRef.current = items;
		setActiveBroadcasts(items);
		notifyNewBroadcasts(uid, items);
		return items;
	}, [notifyNewBroadcasts, parseBroadcastDoc]);
	const refreshActiveBroadcasts = (0, import_react.useCallback)(async () => {
		const user = auth.currentUser;
		if (!user || !user.emailVerified) {
			activeBroadcastsRef.current = [];
			setActiveBroadcasts([]);
			return [];
		}
		try {
			const q = query(collection(db, "broadcasts"), where("active", "==", true));
			const snap = await getDocs(q);
			return applyBroadcastSnapshot(user.uid, snap.docs.map((d) => ({
				id: d.id,
				data: () => d.data()
			})));
		} catch (err) {
			console.warn("Could not refresh broadcasts:", err);
			return activeBroadcastsRef.current;
		}
	}, [applyBroadcastSnapshot]);
	(0, import_react.useEffect)(() => {
		if (!authUser || !authUser.emailVerified) {
			setActiveBroadcasts([]);
			return;
		}
		const uid = authUser.uid;
		const q = query(collection(db, "broadcasts"), where("active", "==", true));
		const unsub = onSnapshot(q, (snap) => {
			applyBroadcastSnapshot(uid, snap.docs.map((d) => ({
				id: d.id,
				data: () => d.data()
			})));
		}, (err) => {
			console.warn("Broadcast listener error:", err);
		});
		let unsubResume = null;
		let cancelled = false;
		subscribeNativeAppResume(() => {
			refreshActiveBroadcasts();
		}).then((fn) => {
			if (cancelled) fn();
			else unsubResume = fn;
		});
		return () => {
			cancelled = true;
			unsub();
			unsubResume?.();
		};
	}, [
		authUser,
		applyBroadcastSnapshot,
		refreshActiveBroadcasts
	]);
	const fetchAllBroadcasts = (0, import_react.useCallback)(async () => {
		const user = auth.currentUser;
		if (!user || !user.emailVerified || !isAdminRef.current) return [];
		const path = "broadcasts";
		try {
			return (await getDocs(collection(db, "broadcasts"))).docs.map((d) => parseBroadcastDoc(d.id, d.data())).sort((a, b) => b.createdAtMs - a.createdAtMs);
		} catch (error) {
			if (isFirestoreOfflineError(error)) throw new Error("Offline — connect to the internet to load broadcasts.");
			handleFirestoreError(error, OperationType.LIST, path);
		}
	}, [parseBroadcastDoc]);
	const createBroadcast = (0, import_react.useCallback)(async (input) => {
		const user = auth.currentUser;
		if (!user || !user.emailVerified || !isAdminRef.current) throw new Error("Admin access required.");
		const title = clampStr(input.title, 100);
		const message = clampStr(input.message, 500);
		if (title.length < 2) throw new Error("Title must be at least 2 characters.");
		if (message.length < 4) throw new Error("Message must be at least 4 characters.");
		const rawLabel = input.actionLabel ? clampStr(input.actionLabel, 40) : "";
		const rawUrl = input.actionUrl ? input.actionUrl.trim().slice(0, 300) : "";
		if (rawUrl && !/^https:\/\/\S+$/i.test(rawUrl)) throw new Error("Action link must start with https://");
		const randomSuffix = Math.random().toString(36).slice(2, 8);
		const id = `bcast_${Date.now()}_${randomSuffix}`;
		const path = `broadcasts/${id}`;
		const actionLabel = rawLabel || null;
		const actionUrl = rawUrl || null;
		const active = input.active !== false;
		try {
			await setDoc(doc(db, "broadcasts", id), {
				id,
				title,
				message,
				kind: input.kind,
				displayMode: input.displayMode,
				audience: input.audience,
				actionLabel,
				actionUrl,
				active,
				createdBy: user.uid,
				createdAt: serverTimestamp(),
				updatedAt: serverTimestamp()
			});
		} catch (error) {
			if (isFirestoreOfflineError(error)) throw new Error("You are offline. Reconnect to publish broadcasts.");
			handleFirestoreError(error, OperationType.CREATE, path);
		}
		const nowMs = Date.now();
		const created = {
			id,
			title,
			message,
			kind: input.kind,
			displayMode: input.displayMode,
			audience: input.audience,
			actionLabel,
			actionUrl,
			active,
			createdBy: user.uid,
			createdAtMs: nowMs,
			updatedAtMs: nowMs
		};
		refreshActiveBroadcasts();
		return created;
	}, [refreshActiveBroadcasts]);
	const updateBroadcast = (0, import_react.useCallback)(async (id, input) => {
		const user = auth.currentUser;
		if (!user || !user.emailVerified || !isAdminRef.current) throw new Error("Admin access required.");
		const cleanId = id.trim();
		if (!cleanId) throw new Error("Broadcast ID is required.");
		const title = clampStr(input.title, 100);
		const message = clampStr(input.message, 500);
		if (title.length < 2) throw new Error("Title must be at least 2 characters.");
		if (message.length < 4) throw new Error("Message must be at least 4 characters.");
		const rawLabel = input.actionLabel ? clampStr(input.actionLabel, 40) : "";
		const rawUrl = input.actionUrl ? input.actionUrl.trim().slice(0, 300) : "";
		if (rawUrl && !/^https:\/\/\S+$/i.test(rawUrl)) throw new Error("Action link must start with https://");
		const path = `broadcasts/${cleanId}`;
		try {
			await updateDoc(doc(db, "broadcasts", cleanId), {
				title,
				message,
				kind: input.kind,
				displayMode: input.displayMode,
				audience: input.audience,
				actionLabel: rawLabel || null,
				actionUrl: rawUrl || null,
				active: input.active !== false,
				updatedAt: serverTimestamp()
			});
		} catch (error) {
			if (isFirestoreOfflineError(error)) throw new Error("You are offline. Reconnect to update broadcasts.");
			handleFirestoreError(error, OperationType.UPDATE, path);
		}
		refreshActiveBroadcasts();
	}, [refreshActiveBroadcasts]);
	const toggleBroadcastActive = (0, import_react.useCallback)(async (id, active) => {
		const user = auth.currentUser;
		if (!user || !user.emailVerified || !isAdminRef.current) throw new Error("Admin access required.");
		const path = `broadcasts/${id}`;
		try {
			await updateDoc(doc(db, "broadcasts", id), {
				active,
				updatedAt: serverTimestamp()
			});
		} catch (error) {
			if (isFirestoreOfflineError(error)) throw new Error("You are offline. Reconnect to update broadcasts.");
			handleFirestoreError(error, OperationType.UPDATE, path);
		}
		refreshActiveBroadcasts();
	}, [refreshActiveBroadcasts]);
	const deleteBroadcast = (0, import_react.useCallback)(async (id) => {
		const user = auth.currentUser;
		if (!user || !user.emailVerified || !isAdminRef.current) throw new Error("Admin access required.");
		const path = `broadcasts/${id}`;
		try {
			await deleteDoc(doc(db, "broadcasts", id));
		} catch (error) {
			if (isFirestoreOfflineError(error)) throw new Error("You are offline. Reconnect to delete broadcasts.");
			handleFirestoreError(error, OperationType.DELETE, path);
		}
		refreshActiveBroadcasts();
	}, [refreshActiveBroadcasts]);
	const fetchLatestReleaseConfig = (0, import_react.useCallback)(async () => {
		return fetchFirestoreReleaseConfig({ preferServer: true });
	}, []);
	const saveLatestReleaseConfig = (0, import_react.useCallback)(async (input) => {
		const user = auth.currentUser;
		if (!user || !user.emailVerified || !isAdminRef.current) throw new Error("Admin access required.");
		const versionCode = Math.round(Number(input.versionCode));
		const versionName = clampStr(input.versionName.trim(), 40);
		const apkUrl = clampStr(input.apkUrl.trim(), 300);
		const notes = clampStr(input.notes.trim(), 1e3);
		const mandatory = Boolean(input.mandatory);
		if (!Number.isInteger(versionCode) || versionCode < 1 || versionCode > 1e5) throw new Error("Build code must be a whole number between 1 and 100000.");
		if (!versionName) throw new Error("Version name is required (e.g. 1.0.10).");
		if (!isSafeHttpsUrl(apkUrl)) throw new Error("Download / Telegram link must start with https://");
		const path = "appConfig/release";
		try {
			await setDoc(doc(db, "appConfig", "release"), {
				versionCode,
				versionName,
				apkUrl,
				notes,
				mandatory,
				updatedBy: user.uid,
				updatedAt: serverTimestamp()
			});
		} catch (error) {
			if (isFirestoreOfflineError(error)) throw new Error("You are offline. Connect to save the latest release.");
			handleFirestoreError(error, OperationType.WRITE, path);
		}
		return {
			versionCode,
			versionName,
			apkUrl,
			notes,
			mandatory,
			updatedBy: user.uid,
			updatedAtMs: Date.now()
		};
	}, []);
	const setAppPin = (0, import_react.useCallback)(async (pin) => {
		const uid = requireLocalAccountUid();
		if (!uid) return;
		const clean = pin.trim();
		if (!/^\d{4}$/.test(clean)) {
			showNotice("PIN must be exactly 4 digits.");
			return;
		}
		try {
			const hashed = await hashPin(clean);
			setPinHash(hashed);
			await idbSetScoped(uid, "pinHash", hashed);
			removeStorageKey(userStorageKey(uid, "pinHash"));
			clearPinLockoutState(userStorageKey(uid, "pinLockout"));
			setPinLockoutUntil(0);
			lastActivityAtRef.current = Date.now();
			backgroundedAtRef.current = null;
			setIsLocked(false);
			showNotice("4-digit screen lock PIN saved.", "success");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Web Crypto is unavailable here. Screen lock PIN cannot be enabled.";
			showNotice(msg, "warning");
		}
	}, [requireLocalAccountUid, showNotice]);
	const setAutoLockMinutes = (0, import_react.useCallback)((minutes) => {
		const clean = sanitizeAutoLockMinutes(minutes);
		setAutoLockMinutesState(clean);
		autoLockMinutesRef.current = clean;
		lastActivityAtRef.current = Date.now();
		const uid = getActiveVerifiedUid();
		if (uid) idbSetScoped(uid, "autoLockMinutes", clean);
		const label = clean === 0 ? "immediately when leaving" : `after ${clean} minute${clean === 1 ? "" : "s"} of inactivity`;
		showNotice(`Auto-lock set to ${label}.`, "tap");
	}, [getActiveVerifiedUid, showNotice]);
	const clearAppPin = (0, import_react.useCallback)(() => {
		const uid = getActiveVerifiedUid();
		setPinHash("");
		setPinLockoutUntil(0);
		if (uid) {
			idbSetScoped(uid, "pinHash", "");
			removeStorageKey(userStorageKey(uid, "pinHash"));
			clearPinLockoutState(userStorageKey(uid, "pinLockout"));
		} else clearPinLockoutState("callanalyzer.guest.pinLockout");
		const stillLockedByBiometric = Boolean(biometricStatusRef.current?.available && biometricStatusRef.current?.unlockEnabled);
		setIsLocked(stillLockedByBiometric);
		showNotice("Screen lock PIN removed.", "warning");
	}, [getActiveVerifiedUid, showNotice]);
	const unlockWithPin = (0, import_react.useCallback)(async (pin) => {
		const uid = getActiveVerifiedUid();
		const lockoutKey = uid ? userStorageKey(uid, "pinLockout") : "callanalyzer.guest.pinLockout";
		const lockout = readPinLockoutState(lockoutKey);
		const now = Date.now();
		if (lockout.lockUntil > now) {
			setPinLockoutUntil(lockout.lockUntil);
			triggerHaptic("warning");
			return false;
		}
		if (await verifyPin(pin, pinHash)) {
			clearPinLockoutState(lockoutKey);
			setPinLockoutUntil(0);
			lastActivityAtRef.current = Date.now();
			backgroundedAtRef.current = null;
			triggerHaptic("success");
			setIsLocked(false);
			return true;
		}
		const nextAttempts = lockout.failedAttempts + 1;
		const delay = getPinLockoutDelayMs(nextAttempts);
		const nextLockUntil = delay > 0 ? Date.now() + delay : 0;
		writePinLockoutState(lockoutKey, {
			failedAttempts: nextAttempts,
			lockUntil: nextLockUntil
		});
		setPinLockoutUntil(nextLockUntil);
		triggerHaptic("warning");
		return false;
	}, [getActiveVerifiedUid, pinHash]);
	const lockApp = (0, import_react.useCallback)(() => {
		const hasBioLock = Boolean(biometricStatusRef.current?.available && biometricStatusRef.current?.unlockEnabled);
		if (!pinHash && !hasBioLock) {
			showNotice("Turn on Fingerprint App Lock or a 4-digit PIN in Settings → Security first.");
			return;
		}
		triggerHaptic("tap");
		setIsLocked(true);
	}, [pinHash, showNotice]);
	const refreshBiometricStatus = (0, import_react.useCallback)(async () => {
		if (!hasNativeBiometricPlugin()) {
			biometricStatusRef.current = null;
			setBiometricStatus(null);
			return;
		}
		const status = await getNativeBiometricStatus(auth.currentUser?.uid ?? (cachedSessionRef.current?.emailVerified ? cachedSessionRef.current.uid : null));
		biometricStatusRef.current = status;
		setBiometricStatus(status);
	}, []);
	(0, import_react.useEffect)(() => {
		refreshBiometricStatus();
	}, [
		authUser?.uid,
		cachedSession?.uid,
		refreshBiometricStatus
	]);
	(0, import_react.useEffect)(() => {
		const activeUid = authUser?.emailVerified ? authUser.uid : cachedSession?.emailVerified ? cachedSession.uid : null;
		if (!activeUid || !hydratedUid || hydratedUid !== activeUid || isGuest) {
			backgroundedAtRef.current = null;
			return;
		}
		let unsub = null;
		let cancelled = false;
		lastActivityAtRef.current = Date.now();
		const hasLockProtection = () => Boolean(pinHashRef.current) || Boolean(biometricStatusRef.current?.available && biometricStatusRef.current?.unlockEnabled);
		const getTimeoutMs = () => {
			const mins = autoLockMinutesRef.current;
			return mins === 0 ? 1500 : mins * 6e4;
		};
		const markActivity = () => {
			if (isLockedRef.current) return;
			const now = Date.now();
			if (now - lastActivityAtRef.current >= 2e3) lastActivityAtRef.current = now;
		};
		window.addEventListener("pointerdown", markActivity, { passive: true });
		window.addEventListener("keydown", markActivity, { passive: true });
		window.addEventListener("touchstart", markActivity, { passive: true });
		window.addEventListener("scroll", markActivity, { passive: true });
		const idleIntervalId = window.setInterval(() => {
			if (isLockedRef.current) return;
			if (internalNativeDialogDepthRef.current > 0) return;
			if (Date.now() - lastInternalDialogClosedAtRef.current < 1500) return;
			if (!hasLockProtection()) return;
			const mins = autoLockMinutesRef.current;
			if (mins <= 0) return;
			if (Date.now() - lastActivityAtRef.current >= mins * 6e4) setIsLocked(true);
		}, 15e3);
		subscribeNativeAppLifecycle({
			onPause: () => {
				if (internalNativeDialogDepthRef.current > 0) return;
				if (backgroundedAtRef.current === null) backgroundedAtRef.current = Date.now();
			},
			onResume: () => {
				const bgAt = backgroundedAtRef.current;
				backgroundedAtRef.current = null;
				if (internalNativeDialogDepthRef.current > 0) return;
				if (Date.now() - lastInternalDialogClosedAtRef.current < 1500) return;
				const now = Date.now();
				const awayMs = bgAt !== null ? now - bgAt : 0;
				const idleMs = now - lastActivityAtRef.current;
				const thresholdMs = getTimeoutMs();
				if ((awayMs >= thresholdMs || autoLockMinutesRef.current > 0 && idleMs >= thresholdMs) && hasLockProtection()) setIsLocked(true);
				else if (!isLockedRef.current) lastActivityAtRef.current = now;
			}
		}).then((fn) => {
			if (cancelled) fn();
			else unsub = fn;
		});
		return () => {
			cancelled = true;
			window.clearInterval(idleIntervalId);
			window.removeEventListener("pointerdown", markActivity);
			window.removeEventListener("keydown", markActivity);
			window.removeEventListener("touchstart", markActivity);
			window.removeEventListener("scroll", markActivity);
			unsub?.();
		};
	}, [
		authUser?.emailVerified,
		authUser?.uid,
		hydratedUid,
		isGuest
	]);
	const toggleBiometricUnlock = (0, import_react.useCallback)(async (enabled) => {
		const uid = requireLocalAccountUid();
		if (!uid) return false;
		if (!hasNativeBiometricPlugin()) {
			showNotice("Fingerprint App Lock is only available inside the Android APK.", "warning");
			return false;
		}
		try {
			const res = await runWithResumeLockSuppressed(() => setNativeBiometricUnlockEnabled(uid, enabled));
			await refreshBiometricStatus();
			if (res.cancelled) {
				showNotice("Fingerprint verification cancelled.");
				return false;
			}
			showNotice(res.enabled ? "Fingerprint App Lock enabled." : "Fingerprint App Lock disabled.", res.enabled ? "success" : "tap");
			return res.enabled;
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Could not update Fingerprint App Lock.";
			showNotice(msg, "warning");
			return false;
		}
	}, [
		refreshBiometricStatus,
		requireLocalAccountUid,
		runWithResumeLockSuppressed,
		showNotice
	]);
	const unlockWithBiometric = (0, import_react.useCallback)(async () => {
		if (!hasNativeBiometricPlugin()) return false;
		try {
			if ((await runWithResumeLockSuppressed(() => authenticateNativeBiometric({
				title: "Unlock Call Analyzer - ETH",
				subtitle: "Verify your fingerprint to view your calls and contacts",
				negativeButtonText: pinHashRef.current ? "Use PIN" : "Cancel"
			}))).authenticated) {
				const uid = getActiveVerifiedUid();
				clearPinLockoutState(uid ? userStorageKey(uid, "pinLockout") : "callanalyzer.guest.pinLockout");
				setPinLockoutUntil(0);
				lastActivityAtRef.current = Date.now();
				backgroundedAtRef.current = null;
				triggerHaptic("success");
				setIsLocked(false);
				return true;
			}
			return false;
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Fingerprint verification failed.";
			showNotice(msg, "warning");
			return false;
		}
	}, [
		getActiveVerifiedUid,
		runWithResumeLockSuppressed,
		showNotice
	]);
	const enableBiometricLogin = (0, import_react.useCallback)(async (password) => {
		const user = requireSignedInUser();
		if (!user || !user.email) return {
			ok: false,
			error: "Sign in with a verified account first."
		};
		if (!hasNativeBiometricPlugin()) {
			const msg = "Fingerprint sign-in is only available inside the Android APK.";
			showNotice(msg, "warning");
			return {
				ok: false,
				error: msg
			};
		}
		const providerIds = user.providerData.map((p) => p.providerId);
		const isGoogleUser = providerIds.includes("google.com") && !providerIds.includes("password");
		const displayName = stateRef.current.profileName || user.displayName || user.email.split("@")[0];
		try {
			if (isGoogleUser) {
				const res = await runWithResumeLockSuppressed(() => saveNativeBiometricLogin({
					uid: user.uid,
					email: user.email,
					provider: "google",
					displayName
				}));
				await refreshBiometricStatus();
				if (res.cancelled) return {
					ok: false,
					error: "Fingerprint confirmation was cancelled."
				};
				if (res.saved) {
					showNotice(`Fingerprint sign-in enabled for ${user.email}.`, "success");
					return { ok: true };
				}
				return {
					ok: false,
					error: "Could not enable fingerprint sign-in."
				};
			}
			const cleanPwd = password?.trim() || (lastPasswordCredRef.current?.uid === user.uid && lastPasswordCredRef.current.email.toLowerCase() === user.email.toLowerCase() ? lastPasswordCredRef.current.password : "");
			if (!cleanPwd) return {
				ok: false,
				error: "Enter your current password to enable fingerprint sign-in."
			};
			const cred = EmailAuthProvider.credential(user.email, cleanPwd);
			await reauthenticateWithCredential(user, cred);
			const res = await runWithResumeLockSuppressed(() => saveNativeBiometricLogin({
				uid: user.uid,
				email: user.email,
				provider: "password",
				password: cleanPwd,
				displayName
			}));
			await refreshBiometricStatus();
			if (res.cancelled) return {
				ok: false,
				error: "Fingerprint confirmation was cancelled."
			};
			if (res.saved) {
				lastPasswordCredRef.current = {
					uid: user.uid,
					email: user.email,
					password: cleanPwd
				};
				showNotice(`Fingerprint sign-in enabled for ${user.email}.`, "success");
				return { ok: true };
			}
			return {
				ok: false,
				error: "Could not save encrypted fingerprint sign-in."
			};
		} catch (err) {
			const msg = mapFirebaseAuthError(err, err instanceof Error ? err.message : "Could not enable fingerprint sign-in.");
			showNotice(msg, "warning");
			return {
				ok: false,
				error: msg
			};
		}
	}, [
		refreshBiometricStatus,
		requireSignedInUser,
		runWithResumeLockSuppressed,
		showNotice
	]);
	const disableBiometricLogin = (0, import_react.useCallback)(async () => {
		await clearNativeBiometricLogin();
		await refreshBiometricStatus();
		showNotice("Fingerprint sign-in removed from this device.", "tap");
	}, [refreshBiometricStatus, showNotice]);
	const signInWithBiometric = (0, import_react.useCallback)(async () => {
		if (!hasNativeBiometricPlugin()) return {
			ok: false,
			error: "Fingerprint sign-in is only available inside the Android APK."
		};
		try {
			const unlocked = await runWithResumeLockSuppressed(() => unlockNativeBiometricLogin());
			if (unlocked.cancelled || !unlocked.authenticated) return { ok: false };
			if (unlocked.provider === "google") {
				let nativeCred = {
					idToken: null,
					accessToken: null
				};
				try {
					nativeCred = await runWithResumeLockSuppressed(() => runNativeSilentGoogleSignIn());
				} catch {
					nativeCred = {
						idToken: null,
						accessToken: null
					};
				}
				if (!nativeCred.idToken && !nativeCred.accessToken && hasNativeGoogleAuth()) try {
					nativeCred = await runWithResumeLockSuppressed(() => runNativeGoogleSignIn());
				} catch {
					nativeCred = {
						idToken: null,
						accessToken: null
					};
				}
				if (!nativeCred.idToken && !nativeCred.accessToken) {
					const msg = "Google session expired. Tap Continue with Google once to refresh your sign-in.";
					showNotice(msg, "warning");
					return {
						ok: false,
						error: msg
					};
				}
				const credential = GoogleAuthProvider.credential(nativeCred.idToken, nativeCred.accessToken);
				skipInitialLockOnFreshSignInRef.current = true;
				const res = await signInWithCredential(auth, credential);
				lastActivityAtRef.current = Date.now();
				setIsGuest(false);
				setAuthPromptMode("closed");
				setAuthPromptReason(null);
				triggerHaptic("success");
				showNotice(`Signed in as ${res.user.displayName || res.user.email || "Google user"}.`);
				return { ok: true };
			}
			if (!unlocked.email || !unlocked.password) {
				const msg = "Saved fingerprint login was incomplete. Sign in with password once.";
				await clearNativeBiometricLogin();
				await refreshBiometricStatus();
				showNotice(msg, "warning");
				return {
					ok: false,
					error: msg
				};
			}
			skipInitialLockOnFreshSignInRef.current = true;
			const cred = await signInWithEmailAndPassword(auth, unlocked.email, unlocked.password);
			lastPasswordCredRef.current = {
				uid: cred.user.uid,
				email: unlocked.email,
				password: unlocked.password
			};
			lastActivityAtRef.current = Date.now();
			setIsGuest(false);
			setAuthPromptMode("closed");
			setAuthPromptReason(null);
			triggerHaptic("success");
			showNotice(`Signed in as ${cred.user.email || "user"}.`);
			return { ok: true };
		} catch (error) {
			skipInitialLockOnFreshSignInRef.current = false;
			const msg = mapFirebaseAuthError(error, error instanceof Error ? error.message : "Could not complete fingerprint sign-in.");
			showNotice(msg, "warning");
			return {
				ok: false,
				error: msg
			};
		}
	}, [
		refreshBiometricStatus,
		runWithResumeLockSuppressed,
		showNotice
	]);
	const verifyIdentityForPinReset = (0, import_react.useCallback)(async (password) => {
		const user = auth.currentUser;
		if (!user || !user.email) return {
			ok: false,
			error: "Sign in required to verify your account."
		};
		const provider = detectAuthProvider(user);
		try {
			if (provider === "google") {
				if (isNativeCapacitor() && hasNativeGoogleAuth()) {
					const nativeCred = await runWithResumeLockSuppressed(() => runNativeGoogleSignIn());
					if (!nativeCred.idToken && !nativeCred.accessToken) return {
						ok: false,
						error: "Google verification was cancelled."
					};
					const cred = GoogleAuthProvider.credential(nativeCred.idToken, nativeCred.accessToken);
					await reauthenticateWithCredential(user, cred);
				} else await reauthenticateWithPopup(user, googleProvider);
				clearPinLockoutState(userStorageKey(user.uid, "pinLockout"));
				setPinLockoutUntil(0);
				return { ok: true };
			}
			const cleanPwd = (password || "").trim();
			if (!cleanPwd) return {
				ok: false,
				error: "Enter your account password to verify your identity."
			};
			const cred = EmailAuthProvider.credential(user.email, cleanPwd);
			await reauthenticateWithCredential(user, cred);
			lastPasswordCredRef.current = {
				uid: user.uid,
				email: user.email,
				password: cleanPwd
			};
			clearPinLockoutState(userStorageKey(user.uid, "pinLockout"));
			setPinLockoutUntil(0);
			return { ok: true };
		} catch (error) {
			const code = error?.code ?? "";
			if (code === "auth/wrong-password" || code === "auth/invalid-credential") return {
				ok: false,
				error: "Incorrect account password. Try again or send a reset email."
			};
			if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") return {
				ok: false,
				error: "Google verification was cancelled."
			};
			return {
				ok: false,
				error: mapFirebaseAuthError(error, "Could not verify your account right now.")
			};
		}
	}, [runWithResumeLockSuppressed]);
	const deleteUserAccount = (0, import_react.useCallback)(async (password) => {
		const user = auth.currentUser;
		if (!user || !user.email) return {
			ok: false,
			error: "Sign in with a verified account first."
		};
		const verified = await verifyIdentityForPinReset(password);
		if (!verified.ok) return verified;
		const uid = user.uid;
		try {
			await Promise.allSettled([deleteDoc(doc(db, "users", uid)), deleteDoc(doc(db, "userRegistry", uid))]);
			if (hasNativeBiometricPlugin()) {
				try {
					await setNativeBiometricUnlockEnabled(uid, false);
				} catch {}
				if (biometricStatusRef.current?.savedUid === uid) await clearNativeBiometricLogin();
			}
			await clearUserScopedStorage(uid);
			clearLegacyUnscopedKeys();
			await deleteUser(user);
			await runNativeSignOut();
			lastPasswordCredRef.current = null;
			preHydratedRef.current = null;
			writeSessionHintStorage(false);
			setCachedSession(null);
			hydratedUidRef.current = null;
			setHydratedUid(null);
			workspaceReadyRef.current = null;
			isAdminRef.current = false;
			setIsAdmin(false);
			setIsLocked(false);
			setPinLockoutUntil(0);
			backgroundedAtRef.current = null;
			dailyAlertCacheRef.current = null;
			accountMetaRef.current = {
				phone: null,
				bio: null,
				photoURL: null,
				photoExplicitlySet: false,
				termsAccepted: null,
				termsAcceptedAt: null
			};
			setUserPhone(null);
			setUserPhotoUrlState(null);
			setUserBioState("");
			setIsGuest(false);
			setAuthPromptMode("closed");
			setAuthPromptReason(null);
			applySnapshotToState(createEmptySnapshot());
			setLastSyncedAt(null);
			setSyncStatus("signed-out");
			await refreshBiometricStatus();
			showNotice("Your account and all device data have been permanently deleted.", "warning");
			return { ok: true };
		} catch (error) {
			const msg = mapFirebaseAuthError(error, "Could not delete your account right now. Please try again.");
			showNotice(msg, "warning");
			return {
				ok: false,
				error: msg
			};
		}
	}, [
		applySnapshotToState,
		refreshBiometricStatus,
		setCachedSession,
		showNotice,
		verifyIdentityForPinReset
	]);
	const addCall = (0, import_react.useCallback)((input) => {
		if (!requireLocalAccountUid("Login or create an account to import your own call history.")) return {
			added: 0,
			duplicates: 0,
			merged: 0
		};
		const records = Array.isArray(input) ? input : [input];
		if (records.length === 0) return {
			added: 0,
			duplicates: 0,
			merged: 0
		};
		const nextCalls = [...stateRef.current.calls];
		const indexById = /* @__PURE__ */ new Map();
		const indexByDedup = /* @__PURE__ */ new Map();
		nextCalls.forEach((c, idx) => {
			indexById.set(c.id, idx);
			indexByDedup.set(buildCallDedupKey(c), idx);
		});
		const contactsMap = stateRef.current.contacts;
		const fresh = [];
		const updatedExistingMap = /* @__PURE__ */ new Map();
		let dupCount = 0;
		records.forEach((rawRec) => {
			const rec = healCallRecord(rawRec);
			const dedupKey = buildCallDedupKey(rec);
			const matchIdx = indexById.get(rec.id) ?? indexByDedup.get(dedupKey);
			if (matchIdx !== void 0) {
				dupCount += 1;
				const currentRec = nextCalls[matchIdx];
				const { merged, changed } = mergeCallWithoutOverwrite(currentRec, rec);
				if (changed) {
					nextCalls[matchIdx] = merged;
					updatedExistingMap.set(merged.id, merged);
				}
				return;
			}
			const contact = contactsMap[getContactKey(rec.number)];
			const inheritedTag = rec.tag?.trim() || contact?.tag?.trim() || null;
			const inheritedName = rec.name?.trim() || (contact?.name?.trim() && contact.name.trim() !== contact.number ? contact.name.trim() : null);
			const cleanRec = inheritedTag !== rec.tag || inheritedName !== rec.name ? {
				...rec,
				tag: inheritedTag,
				name: inheritedName
			} : rec;
			if (cleanRec.tag) addCustomTag(cleanRec.tag);
			const insertIdx = nextCalls.length;
			nextCalls.push(cleanRec);
			indexById.set(cleanRec.id, insertIdx);
			indexByDedup.set(dedupKey, insertIdx);
			fresh.push(cleanRec);
		});
		const updatedExisting = Array.from(updatedExistingMap.values());
		if (fresh.length > 0 || updatedExisting.length > 0) {
			const orderedCalls = [...nextCalls].sort((a, b) => b.timestamp - a.timestamp);
			stateRef.current = {
				...stateRef.current,
				calls: orderedCalls
			};
			setCalls(orderedCalls);
		}
		return {
			added: fresh.length,
			duplicates: dupCount,
			merged: updatedExisting.length,
			addedIds: fresh.map((c) => c.id)
		};
	}, [addCustomTag, requireLocalAccountUid]);
	const triggerLongGapAlertsForAdded = (0, import_react.useCallback)((addedIds) => {
		if (!addedIds || addedIds.length === 0) return;
		const prefs = stateRef.current.alertTypePrefs;
		if (prefs.longGapCalls === false) return;
		if (stateRef.current.alertSnoozedDate === toEatDateString()) return;
		const addedSet = new Set(addedIds);
		const minGapDays = Math.max(7, Math.min(180, Math.round(prefs.longGapDays ?? 30)));
		const matches = findLongGapReturnCalls(stateRef.current.calls, {
			contacts: stateRef.current.contacts,
			favorites: stateRef.current.favoritesArray,
			minGapDays,
			maxAgeDays: 2
		});
		if (matches.length === 0) return;
		const mutedSet = new Set(stateRef.current.mutedAlertKeys);
		const dismissedSet = new Set(stateRef.current.dismissedMissedArray);
		const newest = matches.find((m) => addedSet.has(m.id) && !notifiedLongGapIdsRef.current.has(m.id) && !mutedSet.has(`longgap:${m.contactKey}`) && !dismissedSet.has(`longgap:${m.id}`));
		if (!newest) return;
		notifiedLongGapIdsRef.current.add(newest.id);
		if (stateRef.current.notificationsEnabled && !isWithinQuietHours(stateRef.current.reminderPrefs)) {
			const displayName = formatDisplayNameOrPhone(newest.name || null, newest.number);
			const verb = newest.direction === "missed" ? "Missed call" : "Called you";
			deliverSystemNotification(`longgap-${newest.id}`, `Back in touch: ${displayName}`, `${verb} after ${newest.gapDays} day${newest.gapDays === 1 ? "" : "s"} · Tap to view or say hi.`, {
				category: "reconnect",
				number: newest.number,
				contactKey: newest.contactKey,
				eventId: newest.id,
				muteKey: `longgap:${newest.contactKey}`,
				occasionType: "reconnect",
				occasionKey: `reconnect:${newest.contactKey}`
			});
		}
	}, [deliverSystemNotification]);
	const importCalls = (0, import_react.useCallback)((records) => {
		const counts = addCall(records);
		if (counts.added > 0 && counts.addedIds?.length) triggerLongGapAlertsForAdded(counts.addedIds);
		return counts;
	}, [addCall, triggerLongGapAlertsForAdded]);
	const canSyncPhoneCalls = isNativeCapacitor() && hasNativeCallLogPlugin();
	const nativeSyncingRef = (0, import_react.useRef)(false);
	const refreshDeviceCallLogStats = (0, import_react.useCallback)(async () => {
		if (!isNativeCapacitor() || !hasNativeCallLogSyncPlugin()) return null;
		const stats = await getDeviceCallLogStats();
		if (stats) setDeviceCallLogStats(stats);
		return stats;
	}, []);
	const runPhoneCallSync = (0, import_react.useCallback)(async ({ fullResync = false, manual = false, includeHiddenOverride } = {}) => {
		const uid = requireLocalAccountUid("Login and verify your email to sync real call logs from your phone.");
		if (!uid) return;
		if (!isNativeCapacitor() || !hasNativeCallLogPlugin()) {
			if (manual) showNotice("Phone call-log sync is only available inside the Android APK.", "warning");
			return;
		}
		if (nativeSyncingRef.current) return;
		nativeSyncingRef.current = true;
		const syncSuffix = "nativeLastCallSync";
		try {
			if (hasNativeCallLogSyncPlugin()) {
				const perm = await getCallLogSyncPermissionStatus();
				if (perm && perm.callLog !== "granted") {
					if (manual) showNotice("Allow Call Log permission first to sync calls from your phone.", "warning");
					return;
				}
				const hasFullHistorySynced = await getScopedWithLegacyMigration(uid, "fullHistorySyncedV5", false);
				const effectiveFullResync = fullResync || !hasFullHistorySynced;
				const includeHiddenNumbers = includeHiddenOverride ?? stateRef.current.includeHiddenCallNumbers;
				let lastProgressNoticeAt = 0;
				const result = await syncNativeCallLogIncremental({
					fullResync: effectiveFullResync,
					includeHiddenNumbers,
					onProgress: (loadedCount, pageNum) => {
						if (manual && pageNum >= 2 && loadedCount - lastProgressNoticeAt >= 2e3) {
							lastProgressNoticeAt = loadedCount;
							showNotice(`Syncing phone call logs… ${loadedCount.toLocaleString()} scanned so far`, "tap");
						}
					}
				});
				let counts = {
					added: 0,
					duplicates: 0,
					merged: 0
				};
				if (result.calls.length > 0) {
					counts = addCall(result.calls);
					if (result.maxCallId > 0) await acknowledgeNativeSyncedCalls(result.maxCallId);
				}
				if (!hasFullHistorySynced && perm?.callLog === "granted" && !result.reachedPageCap) await idbSetScoped(uid, "fullHistorySyncedV5", true);
				refreshDeviceCallLogStats();
				getNativeActiveSims().then((activeSims) => {
					if (!activeSims.length) return;
					const current = stateRef.current.simLabels;
					if (!(current.sim1Label === DEFAULT_SIM_LABELS.sim1Label && current.sim2Label === DEFAULT_SIM_LABELS.sim2Label)) return;
					let nextSim1 = current.sim1Label;
					let nextSim2 = current.sim2Label;
					for (const sim of activeSims) {
						const rawName = sim.carrierName || sim.displayName;
						if (!rawName) continue;
						const shortName = formatCarrierShort(rawName);
						if (!shortName) continue;
						if (sim.slot === "SIM 1") nextSim1 = shortName;
						if (sim.slot === "SIM 2") nextSim2 = shortName;
					}
					if (nextSim1 !== current.sim1Label || nextSim2 !== current.sim2Label) {
						const clean = sanitizeSimLabels({
							sim1Label: nextSim1,
							sim2Label: nextSim2
						});
						stateRef.current = {
							...stateRef.current,
							simLabels: clean
						};
						setSimLabelsState(clean);
					}
				}).catch(() => {});
				if (result.returnedCallIds.length > 0) {
					const currentDismissed = stateRef.current.dismissedMissedArray;
					const currentSet = new Set(currentDismissed);
					const newlyReturned = result.returnedCallIds.filter((id) => !currentSet.has(id));
					if (newlyReturned.length > 0) {
						const merged = Array.from(/* @__PURE__ */ new Set([...newlyReturned, ...currentDismissed])).slice(0, 500);
						setDismissedMissedArray(merged);
					}
				}
				if (counts.added > 0 && counts.addedIds && counts.addedIds.length > 0) {
					const cutoff = prevCallsTabOpenedAtRef.current || stateRef.current.callsTabState.lastOpenedAt;
					const fetchedIdSet = new Set(counts.addedIds);
					const eligibleNewIds = cutoff > 0 ? result.calls.filter((c) => fetchedIdSet.has(c.id) && c.timestamp > cutoff).map((c) => c.id) : !effectiveFullResync ? counts.addedIds : [];
					if (eligibleNewIds.length > 0) {
						setSessionNewCallIdsList((prev) => Array.from(/* @__PURE__ */ new Set([...eligibleNewIds, ...prev])).slice(0, 500));
						if (!callsTabActiveRef.current) setCallsTabState((prev) => ({
							...prev,
							unseenCallIds: Array.from(/* @__PURE__ */ new Set([...eligibleNewIds, ...prev.unseenCallIds])).slice(0, 500)
						}));
					}
				}
				if (counts.added > 0) {
					if (counts.addedIds?.length) triggerLongGapAlertsForAdded(counts.addedIds);
					showNotice(`Synced ${counts.added.toLocaleString()} call${counts.added === 1 ? "" : "s"} from your phone (${stateRef.current.calls.length.toLocaleString()} total).`, "success");
				} else if (manual) showNotice(result.calls.length > 0 ? `Phone call logs up to date (${result.calls.length.toLocaleString()} checked · ${stateRef.current.calls.length.toLocaleString()} in app).` : "Phone call logs are already up to date.", "tap");
				return;
			}
			const lastSince = fullResync ? 0 : await getScopedWithLegacyMigration(uid, syncSuffix, 0);
			const fetched = await fetchNativeRecentCalls(lastSince);
			if (fetched.length === 0) {
				if (manual) showNotice("No calls returned from phone. Check Call Log permission in Android App Info.", "warning");
				return;
			}
			const maxTs = fetched.reduce((acc, item) => Math.max(acc, item.timestamp), lastSince);
			const counts = addCall(fetched);
			await idbSetScoped(uid, syncSuffix, maxTs);
			if (counts.added > 0 && counts.addedIds && counts.addedIds.length > 0) {
				const cutoff = prevCallsTabOpenedAtRef.current || stateRef.current.callsTabState.lastOpenedAt;
				const fetchedIdSet = new Set(counts.addedIds);
				const eligibleNewIds = cutoff > 0 ? fetched.filter((c) => fetchedIdSet.has(c.id) && c.timestamp > cutoff).map((c) => c.id) : !fullResync ? counts.addedIds : [];
				if (eligibleNewIds.length > 0) {
					setSessionNewCallIdsList((prev) => Array.from(/* @__PURE__ */ new Set([...eligibleNewIds, ...prev])).slice(0, 500));
					if (!callsTabActiveRef.current) setCallsTabState((prev) => ({
						...prev,
						unseenCallIds: Array.from(/* @__PURE__ */ new Set([...eligibleNewIds, ...prev.unseenCallIds])).slice(0, 500)
					}));
				}
			}
			if (counts.added > 0) {
				if (counts.addedIds?.length) triggerLongGapAlertsForAdded(counts.addedIds);
				showNotice(`Synced ${counts.added} call${counts.added === 1 ? "" : "s"} from your phone.`, "success");
				const latestNewMissed = fetched.find((c) => c.direction === "missed" && c.timestamp > lastSince);
				if (!manual && latestNewMissed && lastSince > 0 && notificationsEnabled && reminderPrefs.missedCallReminderEnabled && stateRef.current.alertTypePrefs.missedCalls && stateRef.current.alertSnoozedDate !== toEatDateString() && !isWithinQuietHours(reminderPrefs)) {
					const cKey = getContactKey(latestNewMissed.number);
					const muteKey = `missed:${cKey}`;
					if (!stateRef.current.mutedAlertKeys.includes(muteKey)) {
						const label = latestNewMissed.name?.trim() || latestNewMissed.number;
						deliverSystemNotification(latestNewMissed.id, `Missed call from ${label}`, "Open Call Analyzer to call back or schedule a reminder.", {
							category: "missed",
							number: latestNewMissed.number,
							contactKey: cKey,
							eventId: latestNewMissed.id,
							muteKey
						});
					}
				}
			} else if (manual) showNotice(`Phone call logs up to date (${fetched.length} checked).`, "tap");
		} catch (err) {
			const rawMsg = err instanceof Error ? err.message : String(err || "Permission denied");
			showNotice(`Phone call sync failed: ${rawMsg}`, "warning");
		} finally {
			nativeSyncingRef.current = false;
		}
	}, [
		addCall,
		deliverSystemNotification,
		notificationsEnabled,
		reminderPrefs,
		refreshDeviceCallLogStats,
		requireLocalAccountUid,
		showNotice,
		triggerLongGapAlertsForAdded
	]);
	const syncPhoneCalls = (0, import_react.useCallback)(async (options) => {
		await runPhoneCallSync({
			fullResync: options?.fullResync ?? true,
			manual: !options?.silent
		});
	}, [runPhoneCallSync]);
	const setIncludeHiddenCallNumbers = (0, import_react.useCallback)(async (enabled) => {
		const uid = requireLocalAccountUid("Sign in to change call-log sync preferences.");
		if (!uid) return;
		setIncludeHiddenCallNumbersState(enabled);
		stateRef.current = {
			...stateRef.current,
			includeHiddenCallNumbers: enabled
		};
		await idbSetScoped(uid, "includeHiddenCallNumbers", enabled);
		if (enabled) {
			showNotice("Including private & unknown numbers. Syncing full history...", "tap");
			await runPhoneCallSync({
				fullResync: true,
				manual: true,
				includeHiddenOverride: true
			});
		} else {
			setCalls((prev) => {
				const filtered = prev.filter((c) => !(c.id.startsWith("android_") && isHiddenCallerNumber(c.number)));
				stateRef.current = {
					...stateRef.current,
					calls: filtered
				};
				return filtered;
			});
			showNotice("Private & unknown numbers hidden from synced calls.", "tap");
			refreshDeviceCallLogStats();
		}
	}, [
		refreshDeviceCallLogStats,
		requireLocalAccountUid,
		runPhoneCallSync,
		showNotice
	]);
	const syncCallLogsWithCloud = (0, import_react.useCallback)(async (options) => {
		const user = auth.currentUser;
		if (!user || !user.emailVerified || !stateRef.current.callLogSyncEnabled) return;
		if (typeof navigator !== "undefined" && navigator.onLine === false) return;
		if (callLogCloudSyncingRef.current) return;
		callLogCloudSyncingRef.current = true;
		setCallLogCloudSyncing(true);
		setCallLogCloudSyncProgress(null);
		try {
			await ensureWorkspaceReady(user.uid);
			if (!userDocDiagRef.current.exists) await persistWorkspaceToCloud(user, void 0, { silentOnPermissionDenied: true });
			const pulled = await pullCallLogsFromCloud(user.uid, {
				preferServer: true,
				onProgress: (progress) => setCallLogCloudSyncProgress(progress)
			});
			if (pulled.calls.length > 0) addCall(pulled.calls);
			const currentCalls = stateRef.current.calls;
			const nextFingerprint = computeCallsSyncFingerprint(currentCalls);
			if (Boolean(options?.forcePush) || currentCalls.length > 0 && nextFingerprint !== lastPushedCallsFingerprintRef.current) {
				const pushed = await pushCallLogsToCloud(user.uid, currentCalls, { onProgress: (progress) => setCallLogCloudSyncProgress(progress) });
				lastPushedCallsFingerprintRef.current = nextFingerprint;
				setLastCallLogCloudSyncAt(pushed.syncedAtMs);
			} else if (pulled.syncedAtMs) setLastCallLogCloudSyncAt(pulled.syncedAtMs);
		} catch (err) {
			if (!options?.silent && err instanceof Error && err.message !== "OFFLINE") showNotice("Could not sync call logs to cloud right now.", "warning");
		} finally {
			callLogCloudSyncingRef.current = false;
			setCallLogCloudSyncing(false);
			setCallLogCloudSyncProgress(null);
		}
	}, [
		addCall,
		ensureWorkspaceReady,
		persistWorkspaceToCloud,
		showNotice
	]);
	const setCallLogSyncEnabled = (0, import_react.useCallback)(async (enabled) => {
		const user = requireSignedInUser("Sign in to sync call logs between phone and web.");
		if (!user) return;
		setCallLogSyncEnabledState(enabled);
		stateRef.current = {
			...stateRef.current,
			callLogSyncEnabled: enabled
		};
		idbSetScoped(user.uid, "callLogSyncEnabled", enabled);
		await persistWorkspaceToCloud(user, { callLogSyncEnabled: enabled }, { silentOnPermissionDenied: true });
		if (enabled) {
			showNotice("Call log cloud sync enabled. Syncing now...", "success");
			await syncCallLogsWithCloud({
				silent: true,
				forcePush: true
			});
		} else showNotice("Call log cloud sync turned off. New calls stay only on this device.", "tap");
	}, [
		persistWorkspaceToCloud,
		requireSignedInUser,
		showNotice,
		syncCallLogsWithCloud
	]);
	const clearCloudCallLogs = (0, import_react.useCallback)(async () => {
		const user = requireSignedInUser();
		if (!user) return;
		try {
			await clearCloudCallLogBatches(user.uid);
			lastPushedCallsFingerprintRef.current = "";
			setLastCallLogCloudSyncAt(null);
			showNotice("Cloud copy of call logs deleted. Local phone logs untouched.", "success");
		} catch (err) {
			showNotice(err instanceof Error ? err.message : "Could not clear cloud call logs.", "warning");
		}
	}, [requireSignedInUser, showNotice]);
	(0, import_react.useEffect)(() => {
		if (!authUser?.emailVerified || !hydratedUid || hydratedUid !== authUser.uid) return;
		if (!callLogSyncEnabled) return;
		const timer = window.setTimeout(() => {
			syncCallLogsWithCloud({ silent: true });
		}, 600);
		return () => window.clearTimeout(timer);
	}, [
		authUser?.uid,
		authUser?.emailVerified,
		hydratedUid,
		callLogSyncEnabled,
		syncCallLogsWithCloud
	]);
	(0, import_react.useEffect)(() => {
		if (!authUser?.emailVerified || !hydratedUid || hydratedUid !== authUser.uid) return;
		if (!callLogSyncEnabled || calls.length === 0) return;
		if (computeCallsSyncFingerprint(calls) === lastPushedCallsFingerprintRef.current) return;
		const timer = window.setTimeout(() => {
			syncCallLogsWithCloud({ silent: true });
		}, 2500);
		return () => window.clearTimeout(timer);
	}, [
		authUser?.uid,
		authUser?.emailVerified,
		hydratedUid,
		callLogSyncEnabled,
		calls,
		syncCallLogsWithCloud
	]);
	(0, import_react.useEffect)(() => {
		if (!isNativeCapacitor() || !hasNativeCallLogSyncPlugin()) return;
		updateNativeMissedCallSettings({
			enabled: notificationsEnabled && reminderPrefs.missedCallReminderEnabled && alertTypePrefs.missedCalls && !isAlertsSnoozedToday,
			delayMinutes: reminderPrefs.missedCallReminderDelayMinutes,
			quietHoursEnabled: reminderPrefs.quietHoursEnabled,
			quietStartHour: reminderPrefs.quietStartHour,
			quietEndHour: reminderPrefs.quietEndHour,
			onlySavedContacts: Boolean(reminderPrefs.onlySavedContactsReminder),
			savedNumberKeys: Array.from(new Set(Object.keys(contacts))).slice(0, 5e3)
		});
	}, [
		notificationsEnabled,
		reminderPrefs.missedCallReminderEnabled,
		reminderPrefs.missedCallReminderDelayMinutes,
		reminderPrefs.onlySavedContactsReminder,
		reminderPrefs.quietHoursEnabled,
		reminderPrefs.quietStartHour,
		reminderPrefs.quietEndHour,
		alertTypePrefs.missedCalls,
		isAlertsSnoozedToday,
		contacts
	]);
	const lastSilentContactSyncRef = (0, import_react.useRef)(0);
	const syncIncomingPhoneContactsDiff = (0, import_react.useCallback)((incoming) => {
		if (incoming.length === 0) return {
			added: 0,
			updated: 0
		};
		let added = 0;
		let updated = 0;
		const nextMap = { ...stateRef.current.contacts };
		const changedByKey = /* @__PURE__ */ new Map();
		incoming.forEach((rawItem) => {
			const item = healContactProfile(rawItem);
			const key = item.key || getContactKey(item.number);
			const existing = nextMap[key];
			const incomingHasRealName = !isPhoneLikeName(item.name, item.number);
			if (!existing) {
				added += 1;
				const created = {
					...item,
					key
				};
				nextMap[key] = created;
				changedByKey.set(key, created);
				return;
			}
			const existingHasRealName = !isPhoneLikeName(existing.name, existing.number);
			const nameChanged = incomingHasRealName && (!existingHasRealName || existing.name.trim() !== item.name.trim());
			const bdayAdded = Boolean(item.birthday && !existing.birthday);
			if (!nameChanged && !bdayAdded) return;
			updated += 1;
			const merged = healContactProfile({
				...existing,
				name: nameChanged ? item.name : existing.name,
				birthday: existing.birthday ?? item.birthday,
				updatedAt: Date.now()
			});
			nextMap[key] = merged;
			changedByKey.set(key, merged);
		});
		if (added === 0 && updated === 0) return {
			added: 0,
			updated: 0
		};
		setContacts(nextMap);
		setCalls((prev) => {
			let callsChanged = false;
			const mapped = prev.map((call) => {
				const match = changedByKey.get(getContactKey(call.number));
				if (!match || isPhoneLikeName(match.name, match.number)) return call;
				if (!isPhoneLikeName(call.name, call.number) && call.name?.trim() === match.name.trim()) return call;
				callsChanged = true;
				return healCallRecord({
					...call,
					name: match.name
				});
			});
			return callsChanged ? mapped : prev;
		});
		return {
			added,
			updated
		};
	}, []);
	const runSilentPhoneContactSync = (0, import_react.useCallback)(async (force = false) => {
		const activeUid = authUser?.emailVerified ? authUser.uid : cachedSession?.emailVerified ? cachedSession.uid : null;
		if (!activeUid || !hydratedUid || hydratedUid !== activeUid) return;
		if (!isNativeCapacitor() || !canSyncAllPhoneContacts()) return;
		const now = Date.now();
		if (!force && now - lastSilentContactSyncRef.current < 12e4) return;
		lastSilentContactSyncRef.current = now;
		const res = await loadAllPhoneContactsIfGranted();
		if (!res.granted || res.contacts.length === 0) return;
		syncIncomingPhoneContactsDiff(res.contacts);
	}, [
		authUser,
		cachedSession,
		hydratedUid,
		syncIncomingPhoneContactsDiff
	]);
	const syncPhoneContacts = (0, import_react.useCallback)(async () => {
		await runSilentPhoneContactSync(true);
	}, [runSilentPhoneContactSync]);
	(0, import_react.useEffect)(() => {
		const activeUid = authUser?.emailVerified ? authUser.uid : cachedSession?.emailVerified ? cachedSession.uid : null;
		if (!activeUid || !hydratedUid || hydratedUid !== activeUid) return;
		if (!isNativeCapacitor()) return;
		let cancelled = false;
		let unsubNative = null;
		let unsubContactsResume = null;
		if (canSyncAllPhoneContacts()) {
			runSilentPhoneContactSync(true);
			subscribeNativeAppResume(() => {
				if (!cancelled) runSilentPhoneContactSync(false);
			}).then((cleanup) => {
				if (cancelled) cleanup();
				else unsubContactsResume = cleanup;
			});
		}
		if (hasNativeCallLogPlugin()) {
			const startSyncAndWatch = async () => {
				await runPhoneCallSync({
					fullResync: false,
					manual: false
				});
				if (cancelled) return;
				const cleanup = await subscribeNativeCallLog(() => {
					if (!cancelled) runPhoneCallSync({
						fullResync: false,
						manual: false
					});
				});
				if (cancelled) cleanup();
				else unsubNative = cleanup;
			};
			startSyncAndWatch();
		}
		return () => {
			cancelled = true;
			unsubNative?.();
			unsubContactsResume?.();
		};
	}, [
		authUser,
		cachedSession,
		hydratedUid,
		runPhoneCallSync,
		runSilentPhoneContactSync
	]);
	const importContactProfiles = (0, import_react.useCallback)((incoming) => {
		if (!requireLocalAccountUid("Login or create an account to import your phone contacts.")) return {
			added: 0,
			updated: 0
		};
		let added = 0;
		let updated = 0;
		const changedProfiles = [];
		const nextMap = { ...stateRef.current.contacts };
		const incomingByKey = /* @__PURE__ */ new Map();
		incoming.forEach((rawItem) => {
			const item = healContactProfile(rawItem);
			const key = item.key || getContactKey(item.number);
			incomingByKey.set(key, item);
			const existing = nextMap[key];
			if (!existing) {
				added += 1;
				const created = {
					...item,
					key
				};
				nextMap[key] = created;
				changedProfiles.push(created);
			} else {
				updated += 1;
				const mergedEvents = [...existing.events];
				item.events.forEach((evt) => {
					if (!mergedEvents.some((e) => e.title === evt.title && e.month === evt.month && e.day === evt.day)) mergedEvents.push(evt);
				});
				const merged = healContactProfile({
					...existing,
					name: item.name && item.name !== item.number ? item.name : existing.name,
					tag: item.tag || existing.tag,
					birthday: item.birthday ?? existing.birthday,
					events: mergedEvents,
					notes: item.notes || existing.notes,
					telegramUsername: existing.telegramUsername || item.telegramUsername || void 0,
					instagramUsername: existing.instagramUsername || item.instagramUsername || void 0,
					updatedAt: Date.now()
				});
				nextMap[key] = merged;
				changedProfiles.push(merged);
			}
		});
		setContacts(nextMap);
		setCalls((prev) => prev.map((call) => {
			const match = incomingByKey.get(getContactKey(call.number));
			if (!match) return call;
			return healCallRecord({
				...call,
				name: match.name && match.name !== match.number ? match.name : call.name,
				tag: match.tag || call.tag
			});
		}));
		return {
			added,
			updated
		};
	}, [requireLocalAccountUid]);
	const importBackupPackage = (0, import_react.useCallback)((pkg) => {
		const uid = requireLocalAccountUid("Login or create an account to import calls and backups.");
		if (!uid) return {
			callsAdded: 0,
			callsDuplicates: 0,
			callsMerged: 0,
			contactsAdded: 0,
			contactsUpdated: 0,
			scheduledAdded: 0,
			tagsAdded: 0,
			restoredSections: []
		};
		const restoredSections = [];
		let tagsAdded = 0;
		if (pkg.tags.length > 0) {
			const existingLower = new Set(customTags.map((t) => t.trim().toLowerCase()));
			pkg.tags.forEach((tag) => {
				if (!existingLower.has(tag.trim().toLowerCase())) {
					existingLower.add(tag.trim().toLowerCase());
					tagsAdded += 1;
				}
				addCustomTag(tag);
			});
			if (tagsAdded > 0) restoredSections.push("Tags");
		}
		let contactsAdded = 0;
		let contactsUpdated = 0;
		if (pkg.contacts.length > 0) {
			const mergedContactsMap = { ...stateRef.current.contacts };
			const changedContacts = [];
			pkg.contacts.forEach((rawItem) => {
				const item = healContactProfile(rawItem);
				const key = item.key || getContactKey(item.number);
				const existing = mergedContactsMap[key];
				if (!existing) {
					contactsAdded += 1;
					const created = {
						...item,
						key
					};
					mergedContactsMap[key] = created;
					changedContacts.push(created);
				} else {
					const mergedEvents = [...existing.events];
					item.events.forEach((evt) => {
						if (!mergedEvents.some((e) => e.title === evt.title && e.month === evt.month && e.day === evt.day)) mergedEvents.push(evt);
					});
					const nextName = existing.name.trim() && existing.name.trim() !== existing.number ? existing.name : item.name && item.name !== item.number ? item.name : existing.name;
					const nextTag = existing.tag.trim() ? existing.tag : item.tag;
					const nextNotes = existing.notes.trim() ? existing.notes : item.notes;
					const nextBirthday = existing.birthday ?? item.birthday;
					const nextTelegram = existing.telegramUsername || item.telegramUsername || void 0;
					const nextInstagram = existing.instagramUsername || item.instagramUsername || void 0;
					if (nextName !== existing.name || nextTag !== existing.tag || nextNotes !== existing.notes || nextBirthday !== existing.birthday || nextTelegram !== existing.telegramUsername || nextInstagram !== existing.instagramUsername || mergedEvents.length !== existing.events.length) {
						contactsUpdated += 1;
						const updatedProfile = healContactProfile({
							...existing,
							name: nextName,
							tag: nextTag,
							notes: nextNotes,
							birthday: nextBirthday,
							events: mergedEvents,
							telegramUsername: nextTelegram,
							instagramUsername: nextInstagram,
							updatedAt: Date.now()
						});
						mergedContactsMap[key] = updatedProfile;
						changedContacts.push(updatedProfile);
					}
				}
			});
			if (changedContacts.length > 0) {
				stateRef.current = {
					...stateRef.current,
					contacts: mergedContactsMap
				};
				setContacts(mergedContactsMap);
				restoredSections.push("Contacts");
			}
		}
		const callCounts = addCall(pkg.calls);
		if (callCounts.added > 0 || (callCounts.merged ?? 0) > 0) restoredSections.push("Calls");
		let scheduledAdded = 0;
		if (pkg.scheduledCalls.length > 0) {
			const existingSched = stateRef.current.scheduledCalls;
			const existingKeys = new Set(existingSched.map((s) => `${getContactKey(s.number)}|${Math.round(s.scheduledFor)}`));
			const freshScheduled = [];
			pkg.scheduledCalls.forEach((item) => {
				const sKey = `${getContactKey(item.number)}|${Math.round(item.scheduledFor)}`;
				if (existingKeys.has(sKey)) return;
				existingKeys.add(sKey);
				freshScheduled.push(healScheduledCall(item));
			});
			if (freshScheduled.length > 0) {
				scheduledAdded = freshScheduled.length;
				const nextScheduled = [...freshScheduled, ...existingSched].sort((a, b) => a.scheduledFor - b.scheduledFor);
				stateRef.current = {
					...stateRef.current,
					scheduledCalls: nextScheduled
				};
				setScheduledCalls(nextScheduled);
				restoredSections.push("Scheduled Calls");
			}
		}
		const workspaceOverrides = {};
		if (pkg.favorites.length > 0) {
			const mergedFavs = Array.from(/* @__PURE__ */ new Set([...stateRef.current.favoritesArray, ...pkg.favorites])).slice(0, 200);
			if (mergedFavs.length !== stateRef.current.favoritesArray.length) setFavoritesArray(mergedFavs);
		}
		if (pkg.dismissedMissedIds.length > 0) {
			const mergedDismissed = Array.from(/* @__PURE__ */ new Set([...stateRef.current.dismissedMissedArray, ...pkg.dismissedMissedIds])).slice(0, 500);
			if (mergedDismissed.length !== stateRef.current.dismissedMissedArray.length) setDismissedMissedArray(mergedDismissed);
		}
		if (pkg.mutedAlertKeys.length > 0) {
			const mergedMuted = Array.from(/* @__PURE__ */ new Set([...stateRef.current.mutedAlertKeys, ...pkg.mutedAlertKeys])).slice(0, 200);
			if (mergedMuted.length !== stateRef.current.mutedAlertKeys.length) setMutedAlertKeys(mergedMuted);
		}
		if (pkg.settings) {
			if (pkg.settings.tariffs) {
				const cleanTariffs = sanitizeTariffs(pkg.settings.tariffs);
				setTariffsState(cleanTariffs);
				workspaceOverrides.tariffs = cleanTariffs;
			}
			if (pkg.settings.simLabels) {
				const cleanSimLabels = sanitizeSimLabels(pkg.settings.simLabels);
				setSimLabelsState(cleanSimLabels);
				workspaceOverrides.simLabels = cleanSimLabels;
			}
			if (pkg.settings.calendarPrefs) {
				const cleanCal = sanitizeCalendarPrefs(pkg.settings.calendarPrefs);
				setCalendarPrefsState(cleanCal);
				workspaceOverrides.calendarPrefs = cleanCal;
			}
			if (pkg.settings.reminderPrefs) {
				const cleanRem = sanitizeReminderPrefs(pkg.settings.reminderPrefs);
				setReminderPrefsState(cleanRem);
				workspaceOverrides.reminderPrefs = cleanRem;
			}
			if (pkg.settings.alertTypePrefs) {
				const cleanAlertTypes = sanitizeAlertTypePrefs(pkg.settings.alertTypePrefs);
				setAlertTypePrefsState(cleanAlertTypes);
			}
			if (pkg.settings.voiceBundles) {
				const cleanBundles = sanitizeVoiceBundles(pkg.settings.voiceBundles);
				setVoiceBundlesState(cleanBundles);
				workspaceOverrides.voiceBundles = cleanBundles;
			}
			if (typeof pkg.settings.notificationsEnabled === "boolean") {
				setNotificationsEnabledState(pkg.settings.notificationsEnabled);
				workspaceOverrides.notificationsEnabled = pkg.settings.notificationsEnabled;
			}
			if (pkg.settings.themePreference) {
				setThemePreferenceState(pkg.settings.themePreference);
				workspaceOverrides.theme = pkg.settings.themePreference === "system" ? systemIsDark ? "dark-gray" : "light" : pkg.settings.themePreference;
			}
			if (pkg.settings.fontSizeScale) setFontSizeScaleState(pkg.settings.fontSizeScale);
			if (pkg.settings.fontFamily === "jakarta" || pkg.settings.fontFamily === "outfit" || pkg.settings.fontFamily === "manrope" || pkg.settings.fontFamily === "space" || pkg.settings.fontFamily === "dm") setFontFamilyState(pkg.settings.fontFamily);
			if (pkg.settings.profileName && !stateRef.current.profileName.trim()) {
				setProfileNameState(pkg.settings.profileName);
				workspaceOverrides.profileName = pkg.settings.profileName;
			}
			if (Array.isArray(pkg.settings.expandedSettingsSections)) {
				const cleanSections = sanitizeExpandedSettingsSections(pkg.settings.expandedSettingsSections);
				setExpandedSettingsSectionsState(cleanSections);
				stateRef.current = {
					...stateRef.current,
					expandedSettingsSections: cleanSections
				};
			}
			restoredSections.push("Settings");
		}
		const liveUser = auth.currentUser;
		if (Object.keys(workspaceOverrides).length > 0 && liveUser?.emailVerified && liveUser.uid === uid) ensureWorkspaceReady(liveUser.uid).then(() => persistWorkspaceToCloud(liveUser, workspaceOverrides)).catch(() => {});
		let nextStreaksState = stateRef.current.streaks;
		if (pkg.streaks) {
			const current = stateRef.current.streaks;
			const incomingLast = pkg.streaks.lastActiveDate;
			const currentLast = current.lastActiveDate;
			let newestLastDate = currentLast || incomingLast || null;
			let mergedCurrentStreak = Math.max(current.currentStreak, pkg.streaks.currentStreak);
			if (incomingLast && currentLast) {
				const diff = eatDateDiffDays(currentLast, incomingLast);
				if (Number.isFinite(diff) && diff > 0) {
					newestLastDate = incomingLast;
					mergedCurrentStreak = pkg.streaks.currentStreak;
				} else if (Number.isFinite(diff) && diff < 0) {
					newestLastDate = currentLast;
					mergedCurrentStreak = current.currentStreak;
				}
			} else if (incomingLast && !currentLast) {
				newestLastDate = incomingLast;
				mergedCurrentStreak = pkg.streaks.currentStreak;
			}
			nextStreaksState = getEffectiveStreak({
				currentStreak: mergedCurrentStreak,
				longestStreak: Math.max(current.longestStreak, pkg.streaks.longestStreak),
				lastActiveDate: newestLastDate,
				totalActiveDays: Math.max(current.totalActiveDays ?? 0, pkg.streaks.totalActiveDays ?? 0)
			});
			stateRef.current = {
				...stateRef.current,
				streaks: nextStreaksState
			};
			setStreaksState(nextStreaksState);
			restoredSections.push("Streaks");
		}
		let nextHistoryState = stateRef.current.pointsHistory;
		if (pkg.pointsHistory.length > 0) {
			nextHistoryState = mergePointsHistory(stateRef.current.pointsHistory, pkg.pointsHistory).merged;
			stateRef.current = {
				...stateRef.current,
				pointsHistory: nextHistoryState
			};
			setPointsHistoryState(nextHistoryState);
			restoredSections.push("Score");
		} else if (pkg.importedScore !== null && pkg.importedScore > 0 && stateRef.current.pointsHistory.length === 0) {
			nextHistoryState = [{
				id: `restored_score:${pkg.importedScore}`,
				reason: "daily_open",
				points: pkg.importedScore,
				label: "Restored backup score",
				timestamp: Date.now(),
				eatDate: toEatDateString()
			}];
			stateRef.current = {
				...stateRef.current,
				pointsHistory: nextHistoryState
			};
			setPointsHistoryState(nextHistoryState);
			restoredSections.push("Score");
		}
		const byBadgeId = /* @__PURE__ */ new Map();
		stateRef.current.badges.forEach((b) => byBadgeId.set(b.id, b));
		pkg.badges.forEach((b) => {
			const existing = byBadgeId.get(b.id);
			if (!existing || b.unlockedAt < existing.unlockedAt) byBadgeId.set(b.id, b);
		});
		const reconciled = reconcileBadges(nextStreaksState, nextHistoryState, Array.from(byBadgeId.values()));
		if (reconciled.badges.length > 0 || pkg.badges.length > 0) {
			stateRef.current = {
				...stateRef.current,
				badges: reconciled.badges
			};
			setBadgesState(reconciled.badges);
			if (pkg.badges.length > 0 || reconciled.newlyUnlocked.length > 0) restoredSections.push("Badges");
		}
		if (pkg.contactMilestones.length > 0) {
			const byMilestoneId = /* @__PURE__ */ new Map();
			stateRef.current.contactMilestones.forEach((m) => byMilestoneId.set(m.id, m));
			pkg.contactMilestones.forEach((m) => {
				const existing = byMilestoneId.get(m.id);
				if (!existing) byMilestoneId.set(m.id, m);
				else byMilestoneId.set(m.id, {
					...existing,
					awardedAt: Math.min(existing.awardedAt, m.awardedAt),
					celebratedAt: existing.celebratedAt ?? m.celebratedAt
				});
			});
			const mergedMilestones = Array.from(byMilestoneId.values()).sort((a, b) => b.awardedAt - a.awardedAt || b.days - a.days);
			stateRef.current = {
				...stateRef.current,
				contactMilestones: mergedMilestones
			};
			setContactMilestonesState(mergedMilestones);
			restoredSections.push("Milestones");
		}
		if (Object.keys(pkg.wishTemplates).length > 0) {
			const mergedTemplates = sanitizeWishTemplates({
				...pkg.wishTemplates,
				...stateRef.current.wishTemplates
			});
			stateRef.current = {
				...stateRef.current,
				wishTemplates: mergedTemplates
			};
			setWishTemplatesState(mergedTemplates);
			restoredSections.push("Wishes");
		}
		if (pkg.sentWishes.length > 0) {
			const byWishId = /* @__PURE__ */ new Map();
			stateRef.current.sentWishes.forEach((w) => byWishId.set(w.id, w));
			pkg.sentWishes.forEach((w) => {
				if (!byWishId.has(w.id)) byWishId.set(w.id, w);
			});
			const mergedSentWishes = Array.from(byWishId.values()).sort((a, b) => b.timestamp - a.timestamp);
			stateRef.current = {
				...stateRef.current,
				sentWishes: mergedSentWishes
			};
			setSentWishesState(mergedSentWishes);
			if (!restoredSections.includes("Wishes")) restoredSections.push("Wishes");
		}
		if (Object.keys(pkg.snoozedQuietUntil).length > 0) {
			const nowMs = Date.now();
			const mergedSnoozed = { ...stateRef.current.snoozedQuietUntil };
			Object.entries(pkg.snoozedQuietUntil).forEach(([k, until]) => {
				if (until > nowMs) mergedSnoozed[k] = Math.max(mergedSnoozed[k] ?? 0, until);
			});
			const cleanSnoozed = sanitizeSnoozedQuietUntil(mergedSnoozed);
			stateRef.current = {
				...stateRef.current,
				snoozedQuietUntil: cleanSnoozed
			};
			setSnoozedQuietUntilState(cleanSnoozed);
			restoredSections.push("Reconnect Progress");
		}
		if (pkg.reconnectProgress && pkg.reconnectProgress.weekKey === getEatWeekKey()) {
			const current = sanitizeReconnectProgress(stateRef.current.reconnectProgress);
			const mergedKeys = Array.from(/* @__PURE__ */ new Set([...current.contactedKeys, ...pkg.reconnectProgress.contactedKeys])).slice(0, 200);
			const nextReconnect = {
				weekKey: current.weekKey,
				contactedKeys: mergedKeys
			};
			stateRef.current = {
				...stateRef.current,
				reconnectProgress: nextReconnect
			};
			setReconnectProgressState(nextReconnect);
			if (!restoredSections.includes("Reconnect Progress")) restoredSections.push("Reconnect Progress");
		}
		return {
			callsAdded: callCounts.added,
			callsDuplicates: callCounts.duplicates,
			callsMerged: callCounts.merged ?? 0,
			contactsAdded,
			contactsUpdated,
			scheduledAdded,
			tagsAdded,
			restoredSections
		};
	}, [
		addCall,
		addCustomTag,
		customTags,
		ensureWorkspaceReady,
		persistWorkspaceToCloud,
		requireSignedInUser,
		systemIsDark
	]);
	const patchCall = (0, import_react.useCallback)((id, patch, options) => {
		if (!requireLocalAccountUid()) return;
		triggerHaptic("success");
		const existingCall = stateRef.current.calls.find((c) => c.id === id);
		if (!existingCall) return;
		const cleanTag = patch.tag !== void 0 ? patch.tag?.trim() || null : existingCall.tag;
		if (cleanTag) addCustomTag(cleanTag);
		const applyToContact = Boolean(options?.applyTagToContact && patch.tag !== void 0);
		const targetKey = getContactKey(existingCall.number);
		setCalls((prev) => prev.map((call) => {
			if (call.id === id) return {
				...call,
				...patch,
				tag: cleanTag
			};
			if (applyToContact && getContactKey(call.number) === targetKey) return {
				...call,
				tag: cleanTag,
				name: patch.name !== void 0 ? patch.name || call.name : call.name
			};
			return call;
		}));
		if (applyToContact) {
			const prevProfile = stateRef.current.contacts[targetKey];
			const nextProfile = healContactProfile({
				key: targetKey,
				number: prevProfile?.number || existingCall.number,
				name: (patch.name !== void 0 ? patch.name?.trim() : "") || prevProfile?.name || existingCall.name || existingCall.number,
				tag: cleanTag ?? "",
				birthday: prevProfile?.birthday ?? null,
				events: prevProfile?.events ?? [],
				notes: prevProfile?.notes ?? "",
				updatedAt: Date.now()
			});
			setContacts((prev) => ({
				...prev,
				[targetKey]: nextProfile
			}));
		}
		const tagNotePoint = createTagOrNotePointEntry({
			...existingCall,
			...patch,
			tag: cleanTag
		}, stateRef.current.pointsHistory);
		if (tagNotePoint) {
			const mergedHistory = mergePointsHistory(stateRef.current.pointsHistory, [tagNotePoint]).merged;
			stateRef.current = {
				...stateRef.current,
				pointsHistory: mergedHistory
			};
			setPointsHistoryState(mergedHistory);
			const badgeResult = reconcileBadges(stateRef.current.streaks, mergedHistory, stateRef.current.badges);
			if (badgeResult.badges.length !== stateRef.current.badges.length || badgeResult.newlyUnlocked.length > 0) {
				stateRef.current = {
					...stateRef.current,
					badges: badgeResult.badges
				};
				setBadgesState(badgeResult.badges);
			}
			showNotice(`+${POINTS_CONFIG.CALL_TAG_OR_NOTE} pts earned for tagging/noting a call`, "success");
		}
	}, [
		addCustomTag,
		requireLocalAccountUid,
		showNotice
	]);
	const removeCall = (0, import_react.useCallback)((id) => {
		if (!requireLocalAccountUid()) return;
		triggerHaptic("warning");
		setCalls((prev) => prev.filter((call) => call.id !== id));
	}, [requireLocalAccountUid]);
	const clearCalls = (0, import_react.useCallback)(() => {
		if (!requireLocalAccountUid()) return;
		setCalls([]);
		setDismissedMissedArray([]);
		showNotice("Call history cleared.", "warning");
	}, [requireLocalAccountUid, showNotice]);
	const mergeContacts = (0, import_react.useCallback)((sourceNumber, targetNumber, targetName) => {
		if (!requireLocalAccountUid()) return;
		const sourceNorm = normaliseEthPhone(sourceNumber);
		const cleanTargetNumber = targetNumber.trim();
		const cleanName = targetName.trim() || null;
		setCalls((prev) => prev.map((call) => {
			if (call.number === sourceNumber || normaliseEthPhone(call.number) === sourceNorm) return {
				...call,
				number: cleanTargetNumber,
				name: cleanName ?? call.name
			};
			if (call.number === cleanTargetNumber && cleanName && !call.name) return {
				...call,
				name: cleanName
			};
			return call;
		}));
		showNotice(`Merged into ${cleanName ?? cleanTargetNumber}.`, "success");
	}, [requireLocalAccountUid, showNotice]);
	const upsertContactProfile = (0, import_react.useCallback)((profile) => {
		if (!requireLocalAccountUid()) return;
		triggerHaptic("success");
		const key = profile.key || getContactKey(profile.number);
		const cleanProfile = healContactProfile({
			...profile,
			key,
			updatedAt: Date.now()
		});
		if (cleanProfile.tag.trim()) addCustomTag(cleanProfile.tag);
		setContacts((prev) => ({
			...prev,
			[key]: cleanProfile
		}));
		const nextTag = cleanProfile.tag.trim() || null;
		setCalls((prev) => prev.map((call) => {
			if (getContactKey(call.number) !== key) return call;
			const nextName = cleanProfile.name.trim() && cleanProfile.name.trim() !== cleanProfile.number ? cleanProfile.name.trim() : call.name;
			if (call.name === nextName && (call.tag || null) === nextTag) return call;
			return {
				...call,
				name: nextName,
				tag: nextTag
			};
		}));
	}, [addCustomTag, requireLocalAccountUid]);
	const removeContactProfile = (0, import_react.useCallback)((keyOrNumber) => {
		if (!requireLocalAccountUid()) return;
		const current = stateRef.current.contacts;
		const key = current[keyOrNumber] ? keyOrNumber : getContactKey(keyOrNumber);
		const removed = current[key];
		if (!removed) return;
		const removedName = removed.name?.trim() ?? "";
		const hasRealName = Boolean(removedName) && !isPhoneLikeName(removedName, removed.number);
		setContacts((prev) => {
			if (!prev[key]) return prev;
			const next = { ...prev };
			delete next[key];
			if (hasRealName) {
				const lower = removedName.toLowerCase();
				const remainingSiblings = Object.values(next).filter((p) => p.name?.trim().toLowerCase() === lower && !isPhoneLikeName(p.name, p.number));
				if (remainingSiblings.length > 0 && !remainingSiblings.some((p) => p.isPrimary === true)) {
					const promoted = remainingSiblings[0];
					next[promoted.key] = healContactProfile({
						...promoted,
						isPrimary: true,
						updatedAt: Date.now()
					});
				}
			}
			return next;
		});
		showNotice("Phone number removed.", "warning");
	}, [requireLocalAccountUid, showNotice]);
	const addContactPhoneNumber = (0, import_react.useCallback)((contactName, newNumber, options) => {
		if (!requireLocalAccountUid()) return null;
		const cleanNumber = newNumber.trim();
		const digitsOnly = cleanNumber.replace(/\D/g, "");
		if (!cleanNumber || digitsOnly.length < 3) {
			showNotice("Enter a valid phone number.");
			return null;
		}
		const newKey = getContactKey(cleanNumber);
		if (!newKey) {
			showNotice("Enter a valid phone number.");
			return null;
		}
		const cleanName = contactName.trim();
		const lowerName = cleanName && !isPhoneLikeName(cleanName, cleanNumber) ? cleanName.toLowerCase() : "";
		const existing = stateRef.current.contacts[newKey];
		if (existing && lowerName && existing.name?.trim() && !isPhoneLikeName(existing.name, existing.number) && existing.name.trim().toLowerCase() !== lowerName) {
			showNotice(`This number is already saved under ${existing.name.trim()}.`, "warning");
			return null;
		}
		const now = Date.now();
		const cleanTag = (options?.tag ?? existing?.tag ?? "").trim();
		if (cleanTag) addCustomTag(cleanTag);
		const makePrimary = Boolean(options?.makePrimary);
		const newProfile = healContactProfile({
			key: newKey,
			number: cleanNumber,
			name: cleanName || existing?.name || cleanNumber,
			tag: cleanTag,
			birthday: existing?.birthday ?? null,
			events: existing?.events ?? [],
			notes: existing?.notes ?? "",
			telegramUsername: existing?.telegramUsername,
			instagramUsername: existing?.instagramUsername,
			isPrimary: makePrimary ? true : existing?.isPrimary,
			updatedAt: now
		});
		const siblingKeySet = new Set(options?.siblingKeys ?? []);
		const baseNum = options?.ensureBaseNumber?.trim() || "";
		const baseKey = baseNum ? getContactKey(baseNum) : "";
		if (baseKey && baseKey !== newKey) siblingKeySet.add(baseKey);
		setContacts((prev) => {
			const next = { ...prev };
			if (baseKey && baseKey !== newKey && !next[baseKey] && lowerName) next[baseKey] = healContactProfile({
				key: baseKey,
				number: baseNum,
				name: cleanName,
				tag: cleanTag,
				birthday: null,
				events: [],
				notes: "",
				isPrimary: !makePrimary ? true : void 0,
				updatedAt: now
			});
			Object.values(next).forEach((p) => {
				if (p.key === newKey) return;
				if (lowerName && p.name?.trim().toLowerCase() === lowerName && !isPhoneLikeName(p.name, p.number) || siblingKeySet.has(p.key)) {
					if (makePrimary && p.isPrimary) {
						const cleared = {
							...p,
							updatedAt: now
						};
						delete cleared.isPrimary;
						next[p.key] = healContactProfile(cleared);
					}
				}
			});
			next[newKey] = newProfile;
			return next;
		});
		const nextTag = cleanTag || null;
		setCalls((prev) => prev.map((call) => {
			if (getContactKey(call.number) !== newKey) return call;
			const nextName = newProfile.name.trim() && newProfile.name.trim() !== newProfile.number ? newProfile.name.trim() : call.name;
			if (call.name === nextName && (call.tag || null) === nextTag) return call;
			return {
				...call,
				name: nextName,
				tag: nextTag
			};
		}));
		triggerHaptic("success");
		showNotice(makePrimary ? `Added ${cleanNumber} as primary number.` : `Added ${cleanNumber} to ${newProfile.name}.`, "success");
		return newProfile;
	}, [
		addCustomTag,
		requireLocalAccountUid,
		showNotice
	]);
	const updateContactPhoneNumber = (0, import_react.useCallback)((oldKeyOrNumber, newNumber, options) => {
		if (!requireLocalAccountUid()) return null;
		const cleanNewNumber = newNumber.trim();
		const digitsOnly = cleanNewNumber.replace(/\D/g, "");
		if (!cleanNewNumber || digitsOnly.length < 3) {
			showNotice("Enter a valid phone number.");
			return null;
		}
		const newKey = getContactKey(cleanNewNumber);
		if (!newKey) {
			showNotice("Enter a valid phone number.");
			return null;
		}
		const current = stateRef.current.contacts;
		const oldKey = current[oldKeyOrNumber] ? oldKeyOrNumber : getContactKey(oldKeyOrNumber);
		const oldProfile = current[oldKey];
		const baseName = (oldProfile?.name || options?.fallbackName || cleanNewNumber).trim();
		const baseTag = (oldProfile?.tag || options?.fallbackTag || "").trim();
		const targetExisting = newKey !== oldKey ? current[newKey] : void 0;
		if (targetExisting && targetExisting.name?.trim() && !isPhoneLikeName(targetExisting.name, targetExisting.number) && !isPhoneLikeName(baseName, cleanNewNumber) && targetExisting.name.trim().toLowerCase() !== baseName.toLowerCase()) {
			showNotice(`That number already belongs to ${targetExisting.name.trim()}.`, "warning");
			return null;
		}
		const now = Date.now();
		const mergedEvents = [...oldProfile?.events ?? [], ...(targetExisting?.events ?? []).filter((ev) => !(oldProfile?.events ?? []).some((o) => o.title === ev.title && o.month === ev.month && o.day === ev.day))];
		const updatedProfile = healContactProfile({
			key: newKey,
			number: cleanNewNumber,
			name: baseName,
			tag: baseTag || targetExisting?.tag || "",
			birthday: oldProfile?.birthday ?? targetExisting?.birthday ?? null,
			events: mergedEvents,
			notes: oldProfile?.notes || targetExisting?.notes || "",
			telegramUsername: oldProfile?.telegramUsername || targetExisting?.telegramUsername,
			instagramUsername: oldProfile?.instagramUsername || targetExisting?.instagramUsername,
			isPrimary: oldProfile?.isPrimary || targetExisting?.isPrimary ? true : void 0,
			updatedAt: now
		});
		setContacts((prev) => {
			const next = { ...prev };
			if (oldKey && oldKey !== newKey) delete next[oldKey];
			next[newKey] = updatedProfile;
			return next;
		});
		if (oldKey && oldKey !== newKey) {
			setFavoritesArray((prev) => {
				if (!prev.some((f) => f === oldKey || getContactKey(f) === oldKey)) return prev;
				const filtered = prev.filter((f) => f !== oldKey && getContactKey(f) !== oldKey);
				if (!filtered.includes(newKey)) filtered.push(newKey);
				return filtered;
			});
			setScheduledCalls((prev) => prev.map((s) => s.status === "pending" && getContactKey(s.number) === oldKey ? {
				...s,
				number: cleanNewNumber,
				name: updatedProfile.name
			} : s));
		}
		const nextTag = updatedProfile.tag.trim() || null;
		setCalls((prev) => prev.map((call) => {
			if (getContactKey(call.number) !== newKey) return call;
			const nextName = updatedProfile.name.trim() && updatedProfile.name.trim() !== updatedProfile.number ? updatedProfile.name.trim() : call.name;
			if (call.name === nextName && (call.tag || null) === nextTag) return call;
			return {
				...call,
				name: nextName,
				tag: nextTag
			};
		}));
		triggerHaptic("success");
		showNotice(`Updated phone number to ${cleanNewNumber}.`, "success");
		return updatedProfile;
	}, [requireLocalAccountUid, showNotice]);
	const setPrimaryContactPhone = (0, import_react.useCallback)((keyOrNumber, makePrimary, options) => {
		if (!requireLocalAccountUid()) return;
		const current = stateRef.current.contacts;
		const targetKey = current[keyOrNumber] ? keyOrNumber : getContactKey(keyOrNumber);
		if (!targetKey) return;
		const existingTarget = current[targetKey];
		const linkedList = options?.linkedNumbers ?? [];
		const targetNumber = existingTarget?.number || linkedList.find((item) => item.key === targetKey)?.number || keyOrNumber;
		const resolvedName = (options?.contactName || existingTarget?.name || targetNumber).trim();
		const resolvedTag = (options?.tag || existingTarget?.tag || "").trim();
		const lowerName = resolvedName && !isPhoneLikeName(resolvedName, targetNumber) ? resolvedName.toLowerCase() : "";
		const siblingKeys = /* @__PURE__ */ new Set();
		linkedList.forEach((item) => {
			if (item.key) siblingKeys.add(item.key);
		});
		if (lowerName) Object.values(current).forEach((p) => {
			if (p.name?.trim().toLowerCase() === lowerName && !isPhoneLikeName(p.name, p.number)) siblingKeys.add(p.key);
		});
		siblingKeys.add(targetKey);
		const otherKeys = Array.from(siblingKeys).filter((k) => k !== targetKey);
		if (!makePrimary && otherKeys.length === 0) {
			showNotice("Add another number first to make this one secondary.");
			return;
		}
		const now = Date.now();
		const promotedKey = makePrimary ? targetKey : otherKeys[0];
		const promotedNumber = current[promotedKey]?.number || linkedList.find((item) => item.key === promotedKey)?.number || promotedKey;
		setContacts((prev) => {
			const next = { ...prev };
			siblingKeys.forEach((k) => {
				const prevProfile = next[k];
				const num = prevProfile?.number || linkedList.find((item) => item.key === k)?.number || k;
				const isThisPrimary = k === promotedKey;
				if (!prevProfile && !isThisPrimary && k !== targetKey) return;
				const base = prevProfile ? {
					...prevProfile,
					updatedAt: now
				} : {
					key: k,
					number: num,
					name: resolvedName,
					tag: resolvedTag,
					birthday: null,
					events: [],
					notes: "",
					updatedAt: now
				};
				if (isThisPrimary) base.isPrimary = true;
				else delete base.isPrimary;
				next[k] = healContactProfile(base);
			});
			return next;
		});
		triggerHaptic("success");
		if (makePrimary) showNotice(`Set ${targetNumber} as primary number.`, "success");
		else showNotice(`Set ${targetNumber} as secondary (${promotedNumber} is now primary).`, "success");
	}, [requireLocalAccountUid, showNotice]);
	const getContactProfile = (0, import_react.useCallback)((number) => {
		const key = getContactKey(number);
		return contacts[key] ?? null;
	}, [contacts]);
	const scheduleCall = (0, import_react.useCallback)((input) => {
		const number = input.number.trim();
		const key = getContactKey(number);
		const resolvedName = input.name?.trim() || contacts[key]?.name || null;
		const item = {
			id: `sched-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
			number,
			name: resolvedName,
			scheduledFor: input.scheduledFor,
			note: input.note?.trim() || null,
			sourceCallId: input.sourceCallId ?? null,
			status: "pending",
			notifiedAt: null,
			createdAt: Date.now()
		};
		if (!requireLocalAccountUid()) return item;
		setScheduledCalls((prev) => [item, ...prev].sort((a, b) => a.scheduledFor - b.scheduledFor));
		let nextDismissed = stateRef.current.dismissedMissedArray;
		if (input.sourceCallId && !nextDismissed.includes(input.sourceCallId)) {
			nextDismissed = [...nextDismissed, input.sourceCallId];
			setDismissedMissedArray(nextDismissed);
		}
		const notifyLabel = formatDisplayNameOrPhone(resolvedName, number);
		if (notificationsEnabled && isNativeCapacitor() && hasNativeNotificationsPlugin()) {
			const title = `Call reminder: ${notifyLabel}`;
			const body = item.note || `Scheduled call to ${number}`;
			const sig = `${item.scheduledFor}|${title}|${body}|${nativeAlarmReliability.exactAlarm}`;
			scheduleNativeNotificationDetailed(item.id, title, body, item.scheduledFor, {
				category: "schedule",
				number: item.number,
				contactKey: getContactKey(item.number),
				eventId: item.id,
				muteKey: `sched:${item.id}`
			}).then((res) => {
				if (res.scheduled) nativeScheduledSigRef.current.set(item.id, sig);
				if (!res.scheduled) showNotice(`Saved reminder with ${notifyLabel}. Enable notifications for closed-app alerts.`, "warning");
				else if (res.mode === "inexact") showNotice(`Scheduled with ${notifyLabel} — allow Alarms & reminders in App Permissions so closed-app alerts ring on time.`, "warning");
				else showNotice(`Scheduled call with ${notifyLabel}.`, "success");
				refreshNativeAlarmReliability();
			});
		} else showNotice(`Scheduled call with ${notifyLabel}.`, "success");
		return item;
	}, [
		contacts,
		nativeAlarmReliability.exactAlarm,
		notificationsEnabled,
		refreshNativeAlarmReliability,
		requireLocalAccountUid,
		showNotice
	]);
	const completeScheduledCall = (0, import_react.useCallback)((id) => {
		if (!requireLocalAccountUid()) return;
		if (isNativeCapacitor() && hasNativeNotificationsPlugin()) cancelNativeNotification(id);
		setScheduledCalls((prev) => prev.map((item) => item.id === id ? {
			...item,
			status: "completed"
		} : item));
		showNotice("Scheduled call marked done.", "success");
	}, [requireLocalAccountUid, showNotice]);
	const snoozeScheduledCall = (0, import_react.useCallback)((id, minutes, customNextTime, skipNativeAlarm) => {
		if (!requireLocalAccountUid()) return;
		const nextTime = typeof customNextTime === "number" && customNextTime > 0 ? customNextTime : Date.now() + minutes * 6e4;
		const existingItem = stateRef.current.scheduledCalls.find((item) => item.id === id);
		const updatedItem = existingItem ? {
			...existingItem,
			scheduledFor: nextTime,
			status: "pending",
			notifiedAt: null
		} : null;
		setScheduledCalls((prev) => prev.map((item) => item.id === id ? {
			...item,
			scheduledFor: nextTime,
			status: "pending",
			notifiedAt: null
		} : item).sort((a, b) => a.scheduledFor - b.scheduledFor));
		if (!skipNativeAlarm && updatedItem && notificationsEnabled && isNativeCapacitor() && hasNativeNotificationsPlugin()) {
			const title = `Call reminder: ${formatDisplayNameOrPhone(updatedItem.name, updatedItem.number)}`;
			const body = updatedItem.note || `Scheduled call to ${updatedItem.number}`;
			const sig = `${nextTime}|${title}|${body}|${nativeAlarmReliability.exactAlarm}`;
			scheduleNativeNotificationDetailed(id, title, body, nextTime, {
				category: "schedule",
				number: updatedItem.number,
				contactKey: getContactKey(updatedItem.number),
				eventId: id,
				muteKey: `sched:${id}`
			}).then((res) => {
				if (res.scheduled) nativeScheduledSigRef.current.set(id, sig);
			});
		}
		showNotice(`Snoozed reminder by ${minutes} minutes.`, "tap");
	}, [
		nativeAlarmReliability.exactAlarm,
		notificationsEnabled,
		requireLocalAccountUid,
		showNotice
	]);
	const removeScheduledCall = (0, import_react.useCallback)((id) => {
		if (!requireLocalAccountUid()) return;
		if (isNativeCapacitor() && hasNativeNotificationsPlugin()) cancelNativeNotification(id);
		setScheduledCalls((prev) => prev.filter((item) => item.id !== id));
		showNotice("Scheduled call removed.", "warning");
	}, [requireLocalAccountUid, showNotice]);
	const dismissMissedCall = (0, import_react.useCallback)((id) => {
		if (!requireLocalAccountUid()) return;
		const current = stateRef.current.dismissedMissedArray;
		if (current.includes(id)) return;
		triggerHaptic("tap");
		const next = [...current, id];
		setDismissedMissedArray(next);
	}, [requireLocalAccountUid]);
	const dismissLongGapCall = (0, import_react.useCallback)((callId) => {
		const token = `longgap:${callId}`;
		setReadAlertKeys((prev) => prev.includes(token) ? prev : [token, ...prev].slice(0, 600));
		if (!requireLocalAccountUid()) return;
		const current = stateRef.current.dismissedMissedArray;
		if (current.includes(token)) return;
		triggerHaptic("tap");
		setDismissedMissedArray([token, ...current].slice(0, 500));
	}, [requireLocalAccountUid]);
	const muteAlertKey = (0, import_react.useCallback)((rawKey) => {
		const key = clampStr(rawKey.trim(), 128);
		if (!key) return;
		if (!requireLocalAccountUid()) return;
		const current = stateRef.current.mutedAlertKeys;
		if (current.includes(key)) return;
		triggerHaptic("tap");
		const next = [key, ...current].slice(0, 200);
		setMutedAlertKeys(next);
		showNotice("Muted alerts for this contact/event.");
	}, [requireLocalAccountUid, showNotice]);
	const unmuteAlertKey = (0, import_react.useCallback)((rawKey) => {
		const key = rawKey.trim();
		if (!key) return;
		if (!requireLocalAccountUid()) return;
		triggerHaptic("tap");
		const next = stateRef.current.mutedAlertKeys.filter((item) => item !== key);
		setMutedAlertKeys(next);
		showNotice("Alerts unmuted.", "success");
	}, [requireLocalAccountUid, showNotice]);
	const updateUserProfile = (0, import_react.useCallback)(async (input) => {
		const user = requireSignedInUser("Sign in to update your profile.");
		if (!user) return {
			ok: false,
			error: "Sign in required."
		};
		const cleanName = clampStr(input.displayName.trim(), 120);
		if (!cleanName) return {
			ok: false,
			error: "Username cannot be empty."
		};
		const cleanPhone = input.phone !== void 0 ? input.phone?.trim() ? clampStr(input.phone.trim(), 40) : null : accountMetaRef.current.phone;
		const cleanBio = input.bio !== void 0 ? input.bio?.trim() ? clampStr(input.bio.trim(), 160) : null : accountMetaRef.current.bio;
		const cleanPhoto = input.photoURL !== void 0 ? input.photoURL?.trim() ? clampStr(input.photoURL.trim(), 500) : null : accountMetaRef.current.photoExplicitlySet ? accountMetaRef.current.photoURL : accountMetaRef.current.photoURL ?? user.photoURL ?? null;
		const savedAt = Date.now();
		lastLocalProfileChangeAtRef.current = savedAt;
		localProfileUpdatedAtRef.current = savedAt;
		accountMetaRef.current = {
			...accountMetaRef.current,
			phone: cleanPhone,
			bio: cleanBio,
			photoURL: cleanPhoto,
			photoExplicitlySet: true
		};
		stateRef.current = {
			...stateRef.current,
			profileName: cleanName,
			userPhotoUrl: cleanPhoto,
			userBio: cleanBio ?? ""
		};
		setProfileNameState(cleanName);
		setUserPhone(cleanPhone);
		setUserBioState(cleanBio ?? "");
		setUserPhotoUrlState(cleanPhoto);
		await idbSetScopedBatch(user.uid, [
			{
				key: "profile",
				value: cleanName
			},
			{
				key: "userPhone",
				value: cleanPhone ?? PHOTO_CLEARED_SENTINEL
			},
			{
				key: "photoUrl",
				value: cleanPhoto ?? PHOTO_CLEARED_SENTINEL
			},
			{
				key: "userBio",
				value: cleanBio ?? ""
			},
			{
				key: "profileUpdatedAt",
				value: savedAt
			}
		]);
		showNotice("Profile updated.", "success");
		(async () => {
			const syncWorkspace = async () => {
				try {
					await ensureWorkspaceReady(user.uid);
					const userDocRef = doc(db, "users", user.uid);
					if (userDocDiagRef.current.exists && !userDocDiagRef.current.hasLegacyKeys) try {
						await updateDoc(userDocRef, {
							displayName: cleanName,
							phone: cleanPhone,
							bio: cleanBio,
							photoURL: cleanPhoto,
							syncedAt: serverTimestamp()
						});
						return true;
					} catch {
						try {
							await updateDoc(userDocRef, {
								displayName: cleanName,
								phone: cleanPhone,
								photoURL: cleanPhoto,
								syncedAt: serverTimestamp()
							});
							return true;
						} catch {
							return false;
						}
					}
					return await persistWorkspaceToCloud(user, {
						profileName: cleanName,
						phone: cleanPhone,
						bio: cleanBio,
						photoURL: cleanPhoto
					}, { silentOnPermissionDenied: true }).catch(() => false);
				} catch {
					return false;
				}
			};
			const [, , workspaceRes] = await Promise.allSettled([
				updateProfile(user, {
					displayName: cleanName,
					photoURL: cleanPhoto ?? ""
				}),
				syncUserRegistry(user, cleanName, cleanPhone, cleanPhoto, cleanBio),
				syncWorkspace()
			]);
			if (workspaceRes.status === "fulfilled" && workspaceRes.value && localProfileUpdatedAtRef.current === savedAt) {
				setSyncStatus("synced");
				setLastSyncedAt(Date.now());
			}
		})();
		return { ok: true };
	}, [
		ensureWorkspaceReady,
		persistWorkspaceToCloud,
		requireSignedInUser,
		showNotice,
		syncUserRegistry
	]);
	const changeUserPassword = (0, import_react.useCallback)(async (input) => {
		const user = requireSignedInUser("Sign in to change your password.");
		if (!user || !user.email) return {
			ok: false,
			error: "Sign in required."
		};
		if (detectAuthProvider(user) === "google") return {
			ok: false,
			error: "Google accounts manage their password directly in Google Account settings."
		};
		if (!input.currentPassword) return {
			ok: false,
			error: "Enter your current password."
		};
		if (input.newPassword.length < 6) return {
			ok: false,
			error: "New password must be at least 6 characters."
		};
		if (input.newPassword !== input.confirmPassword) return {
			ok: false,
			error: "New password and confirmation do not match."
		};
		try {
			const cred = EmailAuthProvider.credential(user.email, input.currentPassword);
			await reauthenticateWithCredential(user, cred);
			await updatePassword(user, input.newPassword);
			lastPasswordCredRef.current = {
				uid: user.uid,
				email: user.email,
				password: input.newPassword
			};
			if (hasNativeBiometricPlugin() && biometricStatusRef.current?.hasSavedLogin && biometricStatusRef.current?.savedUid === user.uid && biometricStatusRef.current?.savedProvider === "password") try {
				const displayName = stateRef.current.profileName || user.displayName || user.email.split("@")[0];
				if (!(await runWithResumeLockSuppressed(() => saveNativeBiometricLogin({
					uid: user.uid,
					email: user.email,
					provider: "password",
					password: input.newPassword,
					displayName
				}))).saved) {
					await clearNativeBiometricLogin();
					showNotice("Password updated. Re-enable Fingerprint Sign-In in Settings → Security to save your new password.", "warning");
					await refreshBiometricStatus();
					return { ok: true };
				}
				await refreshBiometricStatus();
			} catch {
				await clearNativeBiometricLogin();
				await refreshBiometricStatus();
			}
			showNotice("Password updated successfully.", "success");
			return { ok: true };
		} catch (error) {
			const code = error?.code ?? "";
			if (code === "auth/wrong-password" || code === "auth/invalid-credential") return {
				ok: false,
				error: "Current password is incorrect."
			};
			if (code === "auth/requires-recent-login") return {
				ok: false,
				error: "Please sign out and sign in again before changing password."
			};
			return {
				ok: false,
				error: mapFirebaseAuthError(error, "Could not update password right now.")
			};
		}
	}, [
		refreshBiometricStatus,
		requireSignedInUser,
		runWithResumeLockSuppressed,
		showNotice
	]);
	(0, import_react.useEffect)(() => {
		if (!isNativeCapacitor() || !hasNativeNotificationsPlugin()) return;
		let cancelled = false;
		let unsub = null;
		const handleAction = (event) => {
			const action = event.actionId;
			const targetId = event.eventId || event.idKey || "";
			const number = event.number?.trim() || "";
			if (action === "shortcut_reminders") {
				setNotificationActionTarget({ openReminders: "action" });
				return;
			}
			if (action === "shortcut_analytics") {
				setNotificationActionTarget({ tab: "analytics" });
				return;
			}
			if (action === "shortcut_usage") {
				setNotificationActionTarget({ tab: "usage" });
				return;
			}
			if (action === "shortcut_calendar") {
				setNotificationActionTarget({ tab: "calendar" });
				return;
			}
			if (action === "call") {
				if (targetId && stateRef.current.scheduledCalls.some((s) => s.id === targetId)) completeScheduledCall(targetId);
				if (number) {
					if (!event.handledNatively) window.location.href = `tel:${number}`;
				} else setNotificationActionTarget({ openReminders: "action" });
				return;
			}
			if (action === "snooze_15m" || action === "snooze_60m") {
				const mins = action === "snooze_15m" ? 15 : 60;
				const snoozeUntil = (event.timestamp && event.timestamp > 0 ? event.timestamp : Date.now()) + mins * 6e4;
				if (event.handledNatively && snoozeUntil <= Date.now()) return;
				if (targetId && stateRef.current.scheduledCalls.some((s) => s.id === targetId)) snoozeScheduledCall(targetId, mins, snoozeUntil, Boolean(event.handledNatively));
				else if (number && !event.handledNatively) scheduleCall({
					number,
					scheduledFor: snoozeUntil,
					note: event.title || "Follow-up call"
				});
				return;
			}
			if (action === "remind_later") {
				if (!event.handledNatively) {
					const nextMs = Date.now() + 72e5;
					scheduleNativeNotification(`${event.idKey || event.eventId || "remind"}-later-${nextMs}`, event.title || "Reminder", event.body || "Tap to view reminder details.", nextMs, {
						category: event.category ?? "other",
						number: event.number ?? null,
						contactKey: event.contactKey ?? null,
						eventId: event.eventId ?? null,
						muteKey: event.muteKey ?? null,
						wishText: event.wishText ?? null,
						occasionType: event.occasionType ?? null,
						occasionKey: event.occasionKey ?? null
					});
				}
				showNotice("Reminder postponed by 2 hours.");
				return;
			}
			if (action === "wish") {
				if (number) {
					const cKey = event.contactKey || getContactKey(number);
					const profile = stateRef.current.contacts[cKey];
					const resolvedName = profile?.name?.trim() || formatDisplayNameOrPhone(event.title, number) || number;
					const occasionType = event.occasionType ?? (event.category === "birthday" ? "birthday" : event.category === "holiday" ? "holiday" : "birthday");
					setWishComposerRequest({
						contactNumber: number,
						contactName: resolvedName,
						contactKey: cKey,
						tag: profile?.tag || void 0,
						occasionType,
						occasionKey: event.occasionKey || event.eventId || occasionType,
						occasionName: event.title || (occasionType === "birthday" ? "Birthday" : "Celebration"),
						initialText: event.wishText || void 0,
						telegramUsername: profile?.telegramUsername,
						instagramUsername: profile?.instagramUsername
					});
				} else setNotificationActionTarget({ openReminders: "wishes" });
				return;
			}
			if (action === "clear") {
				if (event.category === "summary") return;
				if (targetId && stateRef.current.scheduledCalls.some((s) => s.id === targetId)) completeScheduledCall(targetId);
				else if (targetId) dismissMissedCall(targetId);
				if (event.idKey) cancelNativeNotification(event.idKey);
				if (event.category !== "update" && event.category !== "support" && event.category !== "broadcast") showNotice("Reminder cleared.");
				return;
			}
			if (action === "mute") {
				const mKey = event.muteKey || (event.contactKey ? `contact:${event.contactKey}` : event.idKey || "");
				if (mKey) muteAlertKey(mKey);
				if (targetId && stateRef.current.scheduledCalls.some((s) => s.id === targetId)) completeScheduledCall(targetId);
				if (event.idKey) cancelNativeNotification(event.idKey);
				return;
			}
			if (event.category === "summary") setNotificationActionTarget({
				tab: "analytics",
				analyticsRange: "yesterday",
				analyticsHighlight: true
			});
			else if (event.category === "update") setNotificationActionTarget({ openUpdateCheck: true });
			else if (event.category === "support") {
				if (isAdminRef.current) setNotificationActionTarget({ tab: "admin" });
				else setNotificationActionTarget({ openHelpSupport: "admin" });
			} else if (event.category === "holiday") setNotificationActionTarget({ openReminders: "wishes" });
			else if (number) setNotificationActionTarget({ contactNumber: number });
			else if (event.category === "reconnect") setNotificationActionTarget({ openReminders: "quiet" });
			else if (event.category === "birthday") setNotificationActionTarget({ openReminders: "wishes" });
			else setNotificationActionTarget({ openReminders: "action" });
		};
		subscribeNativeNotificationActions((event) => {
			if (!cancelled) handleAction(event);
		}).then((cleanup) => {
			if (cancelled) cleanup();
			else unsub = cleanup;
		});
		return () => {
			cancelled = true;
			unsub?.();
		};
	}, [
		completeScheduledCall,
		dismissMissedCall,
		muteAlertKey,
		scheduleCall,
		showNotice,
		snoozeScheduledCall
	]);
	const setTariffs = (0, import_react.useCallback)((next) => {
		const uid = requireLocalAccountUid();
		if (!uid) return;
		const clean = sanitizeTariffs(next);
		stateRef.current = {
			...stateRef.current,
			tariffs: clean
		};
		setTariffsState(clean);
		const liveUser = auth.currentUser;
		if (liveUser && liveUser.emailVerified && liveUser.uid === uid) ensureWorkspaceReady(uid).then(() => persistWorkspaceToCloud(liveUser, { tariffs: clean })).catch(() => {});
		showNotice("Tariff settings saved.", "success");
	}, [
		ensureWorkspaceReady,
		persistWorkspaceToCloud,
		requireLocalAccountUid,
		showNotice
	]);
	const setSimLabels = (0, import_react.useCallback)((next) => {
		const uid = requireLocalAccountUid();
		if (!uid) return;
		const clean = sanitizeSimLabels(next);
		stateRef.current = {
			...stateRef.current,
			simLabels: clean
		};
		setSimLabelsState(clean);
		const liveUser = auth.currentUser;
		if (liveUser && liveUser.emailVerified && liveUser.uid === uid) ensureWorkspaceReady(uid).then(() => persistWorkspaceToCloud(liveUser, { simLabels: clean })).catch(() => {});
		showNotice("SIM labels saved.", "success");
	}, [
		ensureWorkspaceReady,
		persistWorkspaceToCloud,
		requireLocalAccountUid,
		showNotice
	]);
	const setCalendarPrefs = (0, import_react.useCallback)((next) => {
		const uid = requireLocalAccountUid();
		if (!uid) return;
		const clean = sanitizeCalendarPrefs(next);
		stateRef.current = {
			...stateRef.current,
			calendarPrefs: clean
		};
		setCalendarPrefsState(clean);
		const liveUser = auth.currentUser;
		if (liveUser && liveUser.emailVerified && liveUser.uid === uid) ensureWorkspaceReady(uid).then(() => persistWorkspaceToCloud(liveUser, { calendarPrefs: clean })).catch(() => {});
		showNotice("Calendar defaults saved.", "success");
	}, [
		ensureWorkspaceReady,
		persistWorkspaceToCloud,
		requireLocalAccountUid,
		showNotice
	]);
	const setUiLang = (0, import_react.useCallback)((next) => {
		const normalized = next === "am" ? "am" : "en";
		triggerHaptic("tap");
		saveUiLang(normalized);
		setUiLangState(normalized);
		const targetCalLang = uiLangToCalendarLang(normalized);
		if (stateRef.current.calendarPrefs.defaultLang !== targetCalLang) {
			const updatedCal = sanitizeCalendarPrefs({
				...stateRef.current.calendarPrefs,
				defaultLang: targetCalLang
			});
			stateRef.current = {
				...stateRef.current,
				calendarPrefs: updatedCal
			};
			setCalendarPrefsState(updatedCal);
			const liveUser = auth.currentUser;
			const uid = getActiveVerifiedUid();
			if (liveUser && liveUser.emailVerified && uid && liveUser.uid === uid) ensureWorkspaceReady(uid).then(() => persistWorkspaceToCloud(liveUser, { calendarPrefs: updatedCal })).catch(() => {});
		}
		showNotice(normalized === "am" ? "ቋንቋ ወደ አማርኛ ተቀይሯል።" : "App language switched to English.", "success");
	}, [
		ensureWorkspaceReady,
		getActiveVerifiedUid,
		persistWorkspaceToCloud,
		showNotice
	]);
	const t = (0, import_react.useCallback)((key, vars) => translateUi(uiLang, key, vars), [uiLang]);
	(0, import_react.useEffect)(() => {
		if (typeof document === "undefined") return;
		document.documentElement.lang = uiLang === "am" ? "am" : "en";
	}, [uiLang]);
	const setReminderPrefs = (0, import_react.useCallback)((next) => {
		const uid = requireLocalAccountUid();
		if (!uid) return;
		const clean = sanitizeReminderPrefs(next);
		stateRef.current = {
			...stateRef.current,
			reminderPrefs: clean
		};
		setReminderPrefsState(clean);
		const liveUser = auth.currentUser;
		if (liveUser && liveUser.emailVerified && liveUser.uid === uid) ensureWorkspaceReady(uid).then(() => persistWorkspaceToCloud(liveUser, { reminderPrefs: clean })).catch(() => {});
		showNotice("Reminder timing saved.", "success");
	}, [
		ensureWorkspaceReady,
		persistWorkspaceToCloud,
		requireLocalAccountUid,
		showNotice
	]);
	const setAlertTypePrefs = (0, import_react.useCallback)((next) => {
		triggerHaptic("tap");
		const clean = sanitizeAlertTypePrefs(next);
		setAlertTypePrefsState(clean);
		showNotice("Alert type preferences saved.", "success");
	}, [showNotice]);
	const snoozeAlertsForToday = (0, import_react.useCallback)(() => {
		triggerHaptic("tap");
		const eatDay = toEatDateString();
		setTodayEat(eatDay);
		setAlertSnoozedDate(eatDay);
		showNotice("Alerts snoozed for today.");
	}, [showNotice]);
	const resumeSnoozedAlertsToday = (0, import_react.useCallback)(() => {
		triggerHaptic("tap");
		setAlertSnoozedDate(null);
		showNotice("Alerts resumed for today.", "success");
	}, [showNotice]);
	const markAllAlertsRead = (0, import_react.useCallback)((keys) => {
		const cleanIncoming = keys.map((k) => k.trim()).filter(Boolean);
		if (cleanIncoming.length === 0) return;
		triggerHaptic("tap");
		setReadAlertKeys((prev) => Array.from(/* @__PURE__ */ new Set([...cleanIncoming, ...prev])).slice(0, 600));
		showNotice("All alerts marked as read.");
	}, [showNotice]);
	const markGuideSeen = (0, import_react.useCallback)(() => {
		setGuideSeen(true);
		setWhatsNewSeenVersion((prev) => {
			idbSetScoped(DEVICE_META_SCOPE, "appSeenMeta", {
				guideSeen: true,
				whatsNewVersion: prev
			});
			return prev;
		});
	}, []);
	const markWhatsNewSeen = (0, import_react.useCallback)((version) => {
		const clean = version.trim();
		if (!clean) return;
		setWhatsNewSeenVersion(clean);
		setGuideSeen((prevGuide) => {
			idbSetScoped(DEVICE_META_SCOPE, "appSeenMeta", {
				guideSeen: prevGuide,
				whatsNewVersion: clean
			});
			return prevGuide;
		});
	}, []);
	const setVoiceBundles = (0, import_react.useCallback)((next) => {
		const uid = requireLocalAccountUid();
		if (!uid) return;
		const clean = sanitizeVoiceBundles(next);
		stateRef.current = {
			...stateRef.current,
			voiceBundles: clean
		};
		setVoiceBundlesState(clean);
		const liveUser = auth.currentUser;
		if (liveUser && liveUser.emailVerified && liveUser.uid === uid) ensureWorkspaceReady(uid).then(() => persistWorkspaceToCloud(liveUser, { voiceBundles: clean })).catch(() => {});
		showNotice("Voice bundle tracker updated.", "success");
	}, [
		ensureWorkspaceReady,
		persistWorkspaceToCloud,
		requireLocalAccountUid,
		showNotice
	]);
	const setNotificationsEnabled = (0, import_react.useCallback)((enabled) => {
		const uid = requireLocalAccountUid();
		if (!uid) return;
		triggerHaptic("tap");
		stateRef.current = {
			...stateRef.current,
			notificationsEnabled: enabled
		};
		setNotificationsEnabledState(enabled);
		const liveUser = auth.currentUser;
		if (liveUser && liveUser.emailVerified && liveUser.uid === uid) ensureWorkspaceReady(uid).then(() => persistWorkspaceToCloud(liveUser, { notificationsEnabled: enabled })).catch(() => {});
	}, [
		ensureWorkspaceReady,
		persistWorkspaceToCloud,
		requireLocalAccountUid
	]);
	const toggleFavorite = (0, import_react.useCallback)((number) => {
		if (!requireLocalAccountUid()) return;
		triggerHaptic("tap");
		const key = getContactKey(number);
		const prev = stateRef.current.favoritesArray;
		const hasRaw = prev.includes(number);
		const hasKey = prev.some((item) => getContactKey(item) === key);
		const next = hasRaw || hasKey ? prev.filter((item) => item !== number && getContactKey(item) !== key) : [number, ...prev];
		setFavoritesArray(next);
	}, [requireLocalAccountUid]);
	const setThemeMode = (0, import_react.useCallback)((mode) => {
		triggerHaptic("tap");
		const liveSystemDark = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)").matches : systemIsDark;
		const resolvedNext = mode === "system" ? liveSystemDark ? "dark-gray" : "light" : mode;
		lastLocalThemeChangeAtRef.current = Date.now();
		themePreferenceRef.current = mode;
		stateRef.current = {
			...stateRef.current,
			theme: resolvedNext
		};
		setSystemIsDark(liveSystemDark);
		setThemePreferenceState(mode);
		const user = auth.currentUser;
		if (user && user.emailVerified) ensureWorkspaceReady(user.uid).then(() => persistWorkspaceToCloud(user, { theme: resolvedNext })).catch(() => {});
	}, [
		ensureWorkspaceReady,
		persistWorkspaceToCloud,
		systemIsDark
	]);
	const toggleTheme = (0, import_react.useCallback)(() => {
		triggerHaptic("tap");
		const next = stateRef.current.theme === "dark-gray" ? "light" : "dark-gray";
		lastLocalThemeChangeAtRef.current = Date.now();
		themePreferenceRef.current = next;
		stateRef.current = {
			...stateRef.current,
			theme: next
		};
		setThemePreferenceState(next);
		const user = auth.currentUser;
		if (user && user.emailVerified) ensureWorkspaceReady(user.uid).then(() => persistWorkspaceToCloud(user, { theme: next })).catch(() => {});
	}, [ensureWorkspaceReady, persistWorkspaceToCloud]);
	const setExpandedSettingsSections = (0, import_react.useCallback)((sections) => {
		const clean = sanitizeExpandedSettingsSections(sections);
		stateRef.current = {
			...stateRef.current,
			expandedSettingsSections: clean
		};
		setExpandedSettingsSectionsState(clean);
	}, []);
	const openWishComposer = (0, import_react.useCallback)((ctx) => {
		triggerHaptic("tap");
		setWishComposerRequest(ctx);
	}, []);
	const closeWishComposer = (0, import_react.useCallback)(() => {
		setWishComposerRequest(null);
	}, []);
	const saveWishTemplate = (0, import_react.useCallback)((templateKey, templateText) => {
		if (!requireLocalAccountUid()) return;
		const cleanKey = clampStr(templateKey.trim(), 120);
		const cleanText = clampStr(templateText.trim(), 1e3);
		if (!cleanKey || !cleanText) return;
		const next = {
			...stateRef.current.wishTemplates,
			[cleanKey]: cleanText
		};
		stateRef.current = {
			...stateRef.current,
			wishTemplates: next
		};
		setWishTemplatesState(next);
		showNotice("Saved as your default wish template.", "success");
	}, [requireLocalAccountUid, showNotice]);
	const recordWishOpened = (0, import_react.useCallback)((input) => {
		const now = Date.now();
		const contactKey = clampStr(input.contactKey.trim(), 64);
		const occasionKey = clampStr(input.occasionKey.trim(), 120);
		const year = Math.round(input.year || new Date(now).getFullYear());
		if (!contactKey || !occasionKey) return { awardedPoints: 0 };
		const nextSent = [{
			id: `${contactKey}|${occasionKey}|${year}|${now}`,
			contactKey,
			occasionKey,
			year,
			channel: input.channel,
			timestamp: now
		}, ...stateRef.current.sentWishes].slice(0, 500);
		stateRef.current = {
			...stateRef.current,
			sentWishes: nextSent
		};
		setSentWishesState(nextSent);
		if (!getActiveVerifiedUid() || isGuestRef.current) return { awardedPoints: 0 };
		const pointId = `wish_opened:${contactKey}:${occasionKey}:${year}`;
		if (stateRef.current.pointsHistory.some((e) => e.id === pointId)) return { awardedPoints: 0 };
		const pointEntry = {
			id: pointId,
			reason: "wish_opened",
			points: POINTS_CONFIG.WISH_OPENED,
			label: `Sent ${input.occasionName || "wish"} to ${input.contactName || contactKey}`,
			timestamp: now,
			eatDate: toEatDateString(now),
			meta: `${contactKey}:${occasionKey}:${year}`
		};
		const merged = mergePointsHistory(stateRef.current.pointsHistory, [pointEntry]).merged;
		stateRef.current = {
			...stateRef.current,
			pointsHistory: merged
		};
		setPointsHistoryState(merged);
		const badgeResult = reconcileBadges(stateRef.current.streaks, merged, stateRef.current.badges);
		if (badgeResult.newlyUnlocked.length > 0 || badgeResult.badges.length !== stateRef.current.badges.length) {
			stateRef.current = {
				...stateRef.current,
				badges: badgeResult.badges
			};
			setBadgesState(badgeResult.badges);
		}
		return { awardedPoints: POINTS_CONFIG.WISH_OPENED };
	}, []);
	const snoozeQuietContact = (0, import_react.useCallback)((contactKey, durationMs) => {
		const cleanKey = clampStr(contactKey.trim(), 64);
		if (!cleanKey) return;
		triggerHaptic("tap");
		const next = { ...stateRef.current.snoozedQuietUntil };
		if (durationMs === null) delete next[cleanKey];
		else next[cleanKey] = Date.now() + Math.max(6e4, Math.round(durationMs));
		const clean = sanitizeSnoozedQuietUntil(next);
		stateRef.current = {
			...stateRef.current,
			snoozedQuietUntil: clean
		};
		setSnoozedQuietUntilState(clean);
	}, []);
	const recordQuietReconnect = (0, import_react.useCallback)((contactKey, contactLabel) => {
		const now = Date.now();
		const cleanKey = clampStr(contactKey.trim(), 64);
		if (!cleanKey) return { awardedPoints: 0 };
		const weekKey = getEatWeekKey(now);
		const current = stateRef.current.reconnectProgress.weekKey === weekKey ? stateRef.current.reconnectProgress : {
			weekKey,
			contactedKeys: []
		};
		if (!current.contactedKeys.includes(cleanKey)) {
			const nextProgress = {
				weekKey,
				contactedKeys: [cleanKey, ...current.contactedKeys].slice(0, 200)
			};
			stateRef.current = {
				...stateRef.current,
				reconnectProgress: nextProgress
			};
			setReconnectProgressState(nextProgress);
		}
		if (!getActiveVerifiedUid() || isGuestRef.current) return { awardedPoints: 0 };
		const pointId = `reconnect_contact:${weekKey}:${cleanKey}`;
		if (stateRef.current.pointsHistory.some((e) => e.id === pointId)) return { awardedPoints: 0 };
		const pointEntry = {
			id: pointId,
			reason: "reconnect_contact",
			points: POINTS_CONFIG.RECONNECT_CONTACT,
			label: `Reconnected with ${contactLabel || cleanKey}`,
			timestamp: now,
			eatDate: toEatDateString(now),
			meta: cleanKey
		};
		const merged = mergePointsHistory(stateRef.current.pointsHistory, [pointEntry]).merged;
		stateRef.current = {
			...stateRef.current,
			pointsHistory: merged
		};
		setPointsHistoryState(merged);
		const badgeResult = reconcileBadges(stateRef.current.streaks, merged, stateRef.current.badges);
		if (badgeResult.newlyUnlocked.length > 0 || badgeResult.badges.length !== stateRef.current.badges.length) {
			stateRef.current = {
				...stateRef.current,
				badges: badgeResult.badges
			};
			setBadgesState(badgeResult.badges);
		}
		return { awardedPoints: POINTS_CONFIG.RECONNECT_CONTACT };
	}, []);
	const favorites = (0, import_react.useMemo)(() => new Set(favoritesArray), [favoritesArray]);
	const dismissedMissedIds = (0, import_react.useMemo)(() => new Set(dismissedMissedArray), [dismissedMissedArray]);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined" || !isNativeCapacitor()) return;
		const timer = window.setTimeout(() => {
			syncNativeHomeWidget(buildHomeWidgetSnapshot({
				calls,
				dismissedMissedIds,
				favorites,
				voiceBundles,
				billingMode: tariffs.billingMode,
				uiLang,
				isDark: theme === "dark-gray"
			}));
		}, 380);
		return () => window.clearTimeout(timer);
	}, [
		calls,
		dismissedMissedIds,
		favorites,
		voiceBundles,
		tariffs.billingMode,
		uiLang,
		theme,
		todayEat
	]);
	const mutedAlertSet = (0, import_react.useMemo)(() => new Set(mutedAlertKeys), [mutedAlertKeys]);
	const readAlertSet = (0, import_react.useMemo)(() => new Set(readAlertKeys), [readAlertKeys]);
	const pinEnabled = Boolean(pinHash);
	const needsEmailVerification = Boolean(authUser && !authUser.emailVerified);
	const recordDailyAppOpen = (0, import_react.useCallback)(() => {
		if (!authUser?.emailVerified || hydratedUidRef.current !== authUser.uid || isGuestRef.current) return;
		recordDailyActiveClient(authUser);
		const openResult = applyDailyAppOpen(stateRef.current.streaks, stateRef.current.pointsHistory);
		let nextStreaks = stateRef.current.streaks;
		let nextHistory = stateRef.current.pointsHistory;
		if (openResult.changed) {
			nextStreaks = openResult.streaks;
			nextHistory = openResult.history;
			stateRef.current = {
				...stateRef.current,
				streaks: nextStreaks,
				pointsHistory: nextHistory
			};
			setStreaksState(nextStreaks);
			setPointsHistoryState(nextHistory);
		}
		const badgeResult = reconcileBadges(nextStreaks, nextHistory, stateRef.current.badges);
		if (badgeResult.newlyUnlocked.length > 0 || badgeResult.badges.length !== stateRef.current.badges.length) {
			stateRef.current = {
				...stateRef.current,
				badges: badgeResult.badges
			};
			setBadgesState(badgeResult.badges);
		}
	}, [authUser, recordDailyActiveClient]);
	(0, import_react.useEffect)(() => {
		if (!authUser?.emailVerified || !hydratedUid || hydratedUid !== authUser.uid || isGuest) return;
		if (isLocked) {
			if ((typeof document === "undefined" || document.visibilityState === "visible") && Date.now() - lastPresencePingAtRef.current >= 5e3) flushUserPresence(authUser, 0);
			let unsubLockNative = null;
			let disposed = false;
			if (isNativeCapacitor()) subscribeNativeAppResume(() => {
				if (disposed) return;
				if (Date.now() - lastPresencePingAtRef.current >= 5e3) flushUserPresence(authUser, 0);
			}).then((unsub) => {
				if (disposed) unsub();
				else unsubLockNative = unsub;
			});
			return () => {
				disposed = true;
				unsubLockNative?.();
			};
		}
		recordDailyAppOpen();
		let visibleSinceMs = typeof document !== "undefined" && document.visibilityState === "hidden" ? null : Date.now();
		if (visibleSinceMs !== null && Date.now() - lastPresencePingAtRef.current >= 5e3) flushUserPresence(authUser, 0);
		const flushVisibleElapsed = (forceFlush) => {
			if (visibleSinceMs === null) return 0;
			const now = Date.now();
			const elapsedSec = Math.min(90, Math.max(0, Math.round((now - visibleSinceMs) / 1e3)));
			visibleSinceMs = now;
			if (forceFlush && (elapsedSec > 0 || now - lastPresencePingAtRef.current >= 2e4)) flushUserPresence(authUser, elapsedSec);
			return elapsedSec;
		};
		const heartbeatId = window.setInterval(() => {
			if (document.visibilityState === "visible") flushVisibleElapsed(true);
		}, 25e3);
		const handleResume = () => {
			visibleSinceMs = Date.now();
			recordDailyAppOpen();
			if (Date.now() - lastPresencePingAtRef.current >= 5e3) flushUserPresence(authUser, 0);
		};
		const handleBackground = () => {
			const elapsed = flushVisibleElapsed(false);
			visibleSinceMs = null;
			if (elapsed >= 2 || pendingActiveSecRef.current >= 2) flushUserPresence(authUser, elapsed);
		};
		const onVisible = () => {
			if (document.visibilityState === "visible") handleResume();
			else handleBackground();
		};
		const onFocus = () => {
			if (visibleSinceMs === null && document.visibilityState === "visible") visibleSinceMs = Date.now();
			recordDailyAppOpen();
			if (Date.now() - lastPresencePingAtRef.current >= 5e3) flushUserPresence(authUser, 0);
		};
		const onPageHide = () => {
			handleBackground();
		};
		document.addEventListener("visibilitychange", onVisible);
		window.addEventListener("focus", onFocus);
		window.addEventListener("pagehide", onPageHide);
		let unsubNativeLifecycle = null;
		let disposed = false;
		if (isNativeCapacitor()) subscribeNativeAppLifecycle({
			onResume: () => {
				if (disposed) return;
				handleResume();
			},
			onPause: () => {
				if (disposed) return;
				handleBackground();
			}
		}).then((unsub) => {
			if (disposed) unsub();
			else unsubNativeLifecycle = unsub;
		});
		return () => {
			disposed = true;
			unsubNativeLifecycle?.();
			window.clearInterval(heartbeatId);
			document.removeEventListener("visibilitychange", onVisible);
			window.removeEventListener("focus", onFocus);
			window.removeEventListener("pagehide", onPageHide);
			const remaining = flushVisibleElapsed(false);
			visibleSinceMs = null;
			if (remaining >= 2) flushUserPresence(authUser, remaining);
		};
	}, [
		authUser,
		flushUserPresence,
		hydratedUid,
		isGuest,
		isLocked,
		recordDailyAppOpen
	]);
	const contactStatuses = (0, import_react.useMemo)(() => computeContactStatuses(calls, contacts, reminderPrefs.missedCallReminderDelayMinutes), [
		calls,
		contacts,
		reminderPrefs.missedCallReminderDelayMinutes
	]);
	const topContactStatuses = (0, import_react.useMemo)(() => Object.values(contactStatuses).filter((s) => s.totalConnectedDays > 0 || s.contactScore > 0).sort((a, b) => b.currentStreak - a.currentStreak || b.longestStreak - a.longestStreak || b.contactScore - a.contactScore), [contactStatuses]);
	(0, import_react.useEffect)(() => {
		const activeUid = getActiveVerifiedUid();
		if (!activeUid || !hydratedUid || hydratedUid !== activeUid || isGuest) return;
		const detectedQuick = detectQuickMissedCallbacks(calls, stateRef.current.pointsHistory, reminderPrefs.missedCallReminderDelayMinutes);
		const reconciledMilestones = reconcileContactMilestones(contactStatuses, stateRef.current.contactMilestones, detectedQuick.history);
		const hasNewPoints = detectedQuick.addedPoints.length > 0 || reconciledMilestones.addedPoints.length > 0;
		const hasNewMilestones = reconciledMilestones.newlyUnlocked.length > 0;
		if (!hasNewPoints && !hasNewMilestones) return;
		const nextHistory = reconciledMilestones.history;
		const nextMilestones = reconciledMilestones.milestones;
		stateRef.current = {
			...stateRef.current,
			pointsHistory: nextHistory,
			contactMilestones: nextMilestones
		};
		if (hasNewPoints) setPointsHistoryState(nextHistory);
		if (hasNewMilestones) setContactMilestonesState(nextMilestones);
		const badgeResult = reconcileBadges(stateRef.current.streaks, nextHistory, stateRef.current.badges);
		if (badgeResult.newlyUnlocked.length > 0 || badgeResult.badges.length !== stateRef.current.badges.length) {
			stateRef.current = {
				...stateRef.current,
				badges: badgeResult.badges
			};
			setBadgesState(badgeResult.badges);
		}
	}, [
		authUser,
		cachedSession,
		getActiveVerifiedUid,
		hydratedUid,
		isGuest,
		calls,
		contactStatuses,
		reminderPrefs.missedCallReminderDelayMinutes
	]);
	const pendingMilestoneCelebration = (0, import_react.useMemo)(() => {
		if (isGuest || !getActiveVerifiedUid() || isLocked) return null;
		const uncelebrated = contactMilestones.filter((m) => m.celebratedAt === null);
		if (uncelebrated.length === 0) return null;
		return [...uncelebrated].sort((a, b) => b.days - a.days || b.awardedAt - a.awardedAt)[0] ?? null;
	}, [
		authUser,
		cachedSession,
		contactMilestones,
		getActiveVerifiedUid,
		isGuest,
		isLocked
	]);
	const markContactMilestoneCelebrated = (0, import_react.useCallback)((milestoneId) => {
		if (!milestoneId) return;
		const now = Date.now();
		const next = stateRef.current.contactMilestones.map((m) => m.id === milestoneId && m.celebratedAt === null ? {
			...m,
			celebratedAt: now
		} : m);
		stateRef.current = {
			...stateRef.current,
			contactMilestones: next
		};
		setContactMilestonesState(next);
	}, []);
	const dismissAllPendingMilestones = (0, import_react.useCallback)(() => {
		const now = Date.now();
		const next = stateRef.current.contactMilestones.map((m) => m.celebratedAt === null ? {
			...m,
			celebratedAt: now
		} : m);
		stateRef.current = {
			...stateRef.current,
			contactMilestones: next
		};
		setContactMilestonesState(next);
	}, []);
	const score = (0, import_react.useMemo)(() => computeScoreFromHistory(pointsHistory), [pointsHistory]);
	const effectiveStreaks = (0, import_react.useMemo)(() => getEffectiveStreak(streaks), [streaks]);
	const rebuildScore = (0, import_react.useCallback)(() => {
		const detectedQuick = detectQuickMissedCallbacks(stateRef.current.calls, stateRef.current.pointsHistory, stateRef.current.reminderPrefs.missedCallReminderDelayMinutes);
		const reconciledMilestones = reconcileContactMilestones(computeContactStatuses(stateRef.current.calls, stateRef.current.contacts, stateRef.current.reminderPrefs.missedCallReminderDelayMinutes), stateRef.current.contactMilestones, detectedQuick.history);
		const nextHistory = reconciledMilestones.history;
		const nextMilestones = reconciledMilestones.milestones;
		if (detectedQuick.addedPoints.length > 0 || reconciledMilestones.addedPoints.length > 0 || reconciledMilestones.newlyUnlocked.length > 0) {
			stateRef.current = {
				...stateRef.current,
				pointsHistory: nextHistory,
				contactMilestones: nextMilestones
			};
			setPointsHistoryState(nextHistory);
			if (reconciledMilestones.newlyUnlocked.length > 0) setContactMilestonesState(nextMilestones);
		}
		const badgeResult = reconcileBadges(stateRef.current.streaks, nextHistory, stateRef.current.badges);
		if (badgeResult.newlyUnlocked.length > 0 || badgeResult.badges.length !== stateRef.current.badges.length) {
			stateRef.current = {
				...stateRef.current,
				badges: badgeResult.badges
			};
			setBadgesState(badgeResult.badges);
		}
		return computeScoreFromHistory(nextHistory);
	}, []);
	const sessionNewCallIds = (0, import_react.useMemo)(() => new Set(sessionNewCallIdsList), [sessionNewCallIdsList]);
	const markCallsTabOpened = (0, import_react.useCallback)(() => {
		callsTabActiveRef.current = true;
		const activeUser = auth.currentUser;
		if (!activeUser?.emailVerified || hydratedUidRef.current !== activeUser.uid || isGuestRef.current) return;
		const currentTabState = stateRef.current.callsTabState;
		if (currentTabState.lastOpenedAt > 0 && prevCallsTabOpenedAtRef.current === 0) prevCallsTabOpenedAtRef.current = currentTabState.lastOpenedAt;
		if (currentTabState.unseenCallIds.length > 0) setSessionNewCallIdsList((prev) => Array.from(/* @__PURE__ */ new Set([...currentTabState.unseenCallIds, ...prev])).slice(0, 500));
		const nextTabState = {
			lastOpenedAt: Date.now(),
			unseenCallIds: []
		};
		stateRef.current = {
			...stateRef.current,
			callsTabState: nextTabState
		};
		setCallsTabState(nextTabState);
	}, []);
	(0, import_react.useEffect)(() => {
		if (authUser?.emailVerified && hydratedUid && hydratedUid === authUser.uid && !isGuest && !isLocked && callsTabActiveRef.current) markCallsTabOpened();
	}, [
		authUser,
		hydratedUid,
		isGuest,
		isLocked,
		markCallsTabOpened
	]);
	const markCallSeen = (0, import_react.useCallback)((callId) => {
		setSessionNewCallIdsList((prev) => prev.filter((id) => id !== callId));
		setCallsTabState((prev) => {
			if (!prev.unseenCallIds.includes(callId)) return prev;
			return {
				...prev,
				unseenCallIds: prev.unseenCallIds.filter((id) => id !== callId)
			};
		});
	}, []);
	const clearSessionNewCalls = (0, import_react.useCallback)(() => {
		callsTabActiveRef.current = false;
		setSessionNewCallIdsList([]);
	}, []);
	const authProvider = (0, import_react.useMemo)(() => authUser ? detectAuthProvider(authUser) : null, [authUser]);
	const value = (0, import_react.useMemo)(() => ({
		calls,
		contacts,
		scheduledCalls,
		favorites,
		dismissedMissedIds,
		mutedAlertKeys,
		mutedAlertSet,
		tariffs,
		simLabels,
		calendarPrefs,
		reminderPrefs,
		alertTypePrefs,
		setAlertTypePrefs,
		alertSnoozedDate,
		isAlertsSnoozedToday,
		snoozeAlertsForToday,
		resumeSnoozedAlertsToday,
		readAlertKeys,
		readAlertSet,
		markAllAlertsRead,
		guideSeen,
		whatsNewSeenVersion,
		seenMetaReady,
		markGuideSeen,
		markWhatsNewSeen,
		voiceBundles,
		theme,
		themePreference,
		systemIsDark,
		fontSizeScale,
		setFontSizeScale,
		fontFamily,
		setFontFamily,
		dateHeaderStyle,
		setDateHeaderStyle,
		quickActionsStyle,
		setQuickActionsStyle,
		savedContactsLayout,
		setSavedContactsLayout,
		activeBroadcasts,
		refreshActiveBroadcasts,
		dismissedBroadcastIds,
		dismissBroadcast,
		popNotifications,
		pushPopNotification,
		dismissPopNotification,
		pendingAdminChatThreadUid,
		setPendingAdminChatThreadUid,
		deliverSystemNotification,
		profileName,
		userPhotoUrl,
		userBio,
		notificationsEnabled,
		notificationPermission,
		nativeAlarmReliability,
		refreshNativeAlarmReliability,
		refreshNotificationPermission,
		requestAlertPermissions,
		sendTestAlertNotification,
		pinEnabled,
		isLocked,
		pinLockoutUntil,
		autoLockMinutes,
		setAutoLockMinutes,
		verifyIdentityForPinReset,
		biometricAvailable: Boolean(biometricStatus?.available),
		biometricUnlockEnabled: Boolean(biometricStatus?.unlockEnabled),
		biometricSavedLogin: biometricStatus?.hasSavedLogin && biometricStatus.savedEmail ? {
			uid: biometricStatus.savedUid,
			email: biometricStatus.savedEmail,
			provider: biometricStatus.savedProvider ?? "password",
			displayName: biometricStatus.savedDisplayName
		} : null,
		refreshBiometricStatus,
		toggleBiometricUnlock,
		enableBiometricLogin,
		disableBiometricLogin,
		signInWithBiometric,
		unlockWithBiometric,
		authUser,
		cachedSession,
		authLoading,
		skipOfflineBootWait,
		isGuest,
		needsEmailVerification,
		authProvider,
		userPhone,
		notificationActionTarget,
		clearNotificationActionTarget,
		authPromptMode,
		authPromptReason,
		openAuthPrompt,
		closeAuthPrompt,
		enterGuestMode,
		exitGuestMode,
		isAdmin,
		serverClockOffsetMs,
		syncStatus,
		lastSyncedAt,
		notice,
		showNotice,
		signInWithGoogle,
		signInWithEmail,
		createAccountWithEmail,
		resendVerificationEmail,
		checkEmailVerification,
		sendPasswordReset,
		signOutAccount,
		deleteAllLocalData,
		deleteUserAccount,
		syncNow,
		callLogSyncEnabled,
		callLogCloudSyncing,
		callLogCloudSyncProgress,
		lastCallLogCloudSyncAt,
		setCallLogSyncEnabled,
		syncCallLogsWithCloud,
		clearCloudCallLogs,
		canSyncPhoneCalls,
		includeHiddenCallNumbers,
		setIncludeHiddenCallNumbers,
		deviceCallLogStats,
		refreshDeviceCallLogStats,
		syncPhoneCalls,
		syncPhoneContacts,
		fetchRegisteredUsers,
		subscribeRegisteredUsers,
		fetchDailyActiveRecords,
		subscribeDailyActiveRecords,
		fetchAllBroadcasts,
		createBroadcast,
		updateBroadcast,
		toggleBroadcastActive,
		deleteBroadcast,
		fetchLatestReleaseConfig,
		saveLatestReleaseConfig,
		setAppPin,
		clearAppPin,
		unlockWithPin,
		lockApp,
		availableTags,
		customTags,
		streaks,
		effectiveStreaks,
		badges,
		pointsHistory,
		score,
		contactStatuses,
		topContactStatuses,
		contactMilestones,
		pendingMilestoneCelebration,
		markContactMilestoneCelebrated,
		dismissAllPendingMilestones,
		rebuildScore,
		unseenNewCallIds: callsTabState.unseenCallIds,
		sessionNewCallIds,
		markCallsTabOpened,
		markCallSeen,
		clearSessionNewCalls,
		addCustomTag,
		importCalls,
		importBackupPackage,
		patchCall,
		removeCall,
		clearCalls,
		mergeContacts,
		upsertContactProfile,
		removeContactProfile,
		addContactPhoneNumber,
		updateContactPhoneNumber,
		setPrimaryContactPhone,
		importContactProfiles,
		getContactProfile,
		scheduleCall,
		completeScheduledCall,
		snoozeScheduledCall,
		removeScheduledCall,
		dismissMissedCall,
		dismissLongGapCall,
		muteAlertKey,
		unmuteAlertKey,
		updateUserProfile,
		changeUserPassword,
		setTariffs,
		setSimLabels,
		setCalendarPrefs,
		uiLang,
		setUiLang,
		t,
		setReminderPrefs,
		setVoiceBundles,
		setNotificationsEnabled,
		toggleFavorite,
		setThemeMode,
		toggleTheme,
		wishTemplates,
		sentWishes,
		snoozedQuietUntil,
		reconnectProgress,
		expandedSettingsSections,
		setExpandedSettingsSections,
		wishComposerRequest,
		openWishComposer,
		closeWishComposer,
		saveWishTemplate,
		recordWishOpened,
		snoozeQuietContact,
		recordQuietReconnect
	}), [
		calls,
		contacts,
		scheduledCalls,
		favorites,
		dismissedMissedIds,
		mutedAlertKeys,
		mutedAlertSet,
		tariffs,
		simLabels,
		calendarPrefs,
		reminderPrefs,
		alertTypePrefs,
		setAlertTypePrefs,
		alertSnoozedDate,
		isAlertsSnoozedToday,
		snoozeAlertsForToday,
		resumeSnoozedAlertsToday,
		readAlertKeys,
		readAlertSet,
		markAllAlertsRead,
		guideSeen,
		whatsNewSeenVersion,
		seenMetaReady,
		markGuideSeen,
		markWhatsNewSeen,
		voiceBundles,
		theme,
		themePreference,
		systemIsDark,
		fontSizeScale,
		setFontSizeScale,
		fontFamily,
		setFontFamily,
		dateHeaderStyle,
		setDateHeaderStyle,
		quickActionsStyle,
		setQuickActionsStyle,
		savedContactsLayout,
		setSavedContactsLayout,
		activeBroadcasts,
		refreshActiveBroadcasts,
		dismissedBroadcastIds,
		dismissBroadcast,
		popNotifications,
		pushPopNotification,
		dismissPopNotification,
		pendingAdminChatThreadUid,
		setPendingAdminChatThreadUid,
		deliverSystemNotification,
		profileName,
		userPhotoUrl,
		userBio,
		notificationsEnabled,
		notificationPermission,
		nativeAlarmReliability,
		refreshNativeAlarmReliability,
		refreshNotificationPermission,
		requestAlertPermissions,
		sendTestAlertNotification,
		pinEnabled,
		isLocked,
		pinLockoutUntil,
		autoLockMinutes,
		setAutoLockMinutes,
		verifyIdentityForPinReset,
		biometricStatus,
		refreshBiometricStatus,
		toggleBiometricUnlock,
		enableBiometricLogin,
		disableBiometricLogin,
		signInWithBiometric,
		unlockWithBiometric,
		authUser,
		cachedSession,
		authLoading,
		skipOfflineBootWait,
		isGuest,
		needsEmailVerification,
		authProvider,
		userPhone,
		notificationActionTarget,
		clearNotificationActionTarget,
		authPromptMode,
		authPromptReason,
		openAuthPrompt,
		closeAuthPrompt,
		enterGuestMode,
		exitGuestMode,
		isAdmin,
		serverClockOffsetMs,
		syncStatus,
		lastSyncedAt,
		notice,
		showNotice,
		signInWithGoogle,
		signInWithEmail,
		createAccountWithEmail,
		resendVerificationEmail,
		checkEmailVerification,
		sendPasswordReset,
		signOutAccount,
		deleteAllLocalData,
		deleteUserAccount,
		syncNow,
		callLogSyncEnabled,
		callLogCloudSyncing,
		callLogCloudSyncProgress,
		lastCallLogCloudSyncAt,
		setCallLogSyncEnabled,
		syncCallLogsWithCloud,
		clearCloudCallLogs,
		canSyncPhoneCalls,
		includeHiddenCallNumbers,
		setIncludeHiddenCallNumbers,
		deviceCallLogStats,
		refreshDeviceCallLogStats,
		syncPhoneCalls,
		syncPhoneContacts,
		fetchRegisteredUsers,
		subscribeRegisteredUsers,
		fetchDailyActiveRecords,
		subscribeDailyActiveRecords,
		fetchAllBroadcasts,
		createBroadcast,
		updateBroadcast,
		toggleBroadcastActive,
		deleteBroadcast,
		fetchLatestReleaseConfig,
		saveLatestReleaseConfig,
		setAppPin,
		clearAppPin,
		unlockWithPin,
		lockApp,
		availableTags,
		customTags,
		streaks,
		effectiveStreaks,
		badges,
		pointsHistory,
		score,
		contactStatuses,
		topContactStatuses,
		contactMilestones,
		pendingMilestoneCelebration,
		markContactMilestoneCelebrated,
		dismissAllPendingMilestones,
		rebuildScore,
		callsTabState.unseenCallIds,
		sessionNewCallIds,
		markCallsTabOpened,
		markCallSeen,
		clearSessionNewCalls,
		addCustomTag,
		importCalls,
		importBackupPackage,
		patchCall,
		removeCall,
		clearCalls,
		mergeContacts,
		upsertContactProfile,
		removeContactProfile,
		addContactPhoneNumber,
		updateContactPhoneNumber,
		setPrimaryContactPhone,
		importContactProfiles,
		getContactProfile,
		scheduleCall,
		completeScheduledCall,
		snoozeScheduledCall,
		removeScheduledCall,
		dismissMissedCall,
		dismissLongGapCall,
		muteAlertKey,
		unmuteAlertKey,
		updateUserProfile,
		changeUserPassword,
		setTariffs,
		setSimLabels,
		setCalendarPrefs,
		uiLang,
		setUiLang,
		t,
		setReminderPrefs,
		setVoiceBundles,
		setNotificationsEnabled,
		toggleFavorite,
		setThemeMode,
		toggleTheme,
		wishTemplates,
		sentWishes,
		snoozedQuietUntil,
		reconnectProgress,
		expandedSettingsSections,
		setExpandedSettingsSections,
		wishComposerRequest,
		openWishComposer,
		closeWishComposer,
		saveWishTemplate,
		recordWishOpened,
		snoozeQuietContact,
		recordQuietReconnect
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CallsContext.Provider, {
		value,
		children
	});
}
function useCalls() {
	const ctx = (0, import_react.useContext)(CallsContext);
	if (!ctx) throw new Error("useCalls must be used within CallsProvider");
	return ctx;
}
export { parseVCardContacts as $, getActiveBundleAlerts as $t, computeContactStatuses as A, playUiSound as An, formatEthiopianDate as At, cleanContactNote as B, toIsoYmd as Bt, quietContactsAnalysis as C, runNativeFileExport as Cn, initials as Ct, formatDisplayNameOrPhone as D, triggerHaptic as Dn, OTHER_WISH_PRESETS as Dt, unreturnedMissedCalls as E, setHapticsEnabledStorage as En, uiLangToCalendarLang as Et, CONTACT_POINTS_CONFIG as F, getEthiopianMonthGregorianBounds as Ft, getContactKey as G, computeBundleSavingsAdvice as Gt, daysUntilAnnualDate as H, ETHIOPIAN_EMERGENCY_HOTLINES as Ht, POINTS_CONFIG as I, getEthiopianMonthName as It, groupSavedContactsByPerson as J, detectCarrier as Jt, getFrequentAndLongCallers as K, computeBundleStatus as Kt, STREAK_BONUS_DAYS as L, getHolidaysInGregorianYearOrUpcoming as Lt, toEatDateString as M, formatIsoDateDual as Mt, BADGE_DEFINITIONS as N, getDefaultWishTemplate as Nt, sanitizeSocialUsername as O, decodeSoundCnToOfflineBuffer as On, buildBirthdayWish as Ot, CONTACT_BADGE_DEFINITIONS as P, getEthiopianMonthCalendar as Pt, parseCsvContacts as Q, formatSimDisplay as Qt, DEFAULT_RELATIONSHIP_TAGS as R, resolveWishTemplatePlaceholders as Rt, quietContacts as S, runNativeChunkedFileExport as Sn, formatTime as St, triageUnreturnedMissedCalls as T, isHapticsEnabled as Tn, translateUi as Tt, findDuplicateContactCandidates as U, ETHIOPIAN_USSD_CODES as Ut, computeBestCallTimeInsight as V, CARRIER_PRESETS as Vt, findUnsavedFrequentCallers as W, VOICE_BUNDLE_PRESETS as Wt, loadAllPhoneContacts as X, formatEtb as Xt, isContactPickerSupported as Y, estimateCallCostEtb as Yt, mergeTagOptions as Z, formatSimCompact as Zt, buildPeriodReport as _, openBatteryOptimizationSettings as _n, dayKey as _t, dismissUpdateVersionCode as a, getInstalledMessagingApps as an, carrierStats as at, formatReportClipboard as b, requestNativeContactsPermission as bn, formatDateTime as bt, parseBackupImport as c, getNativeHomeWidgetStatus as cn, contactStats as ct, clampStr as d, hasNativeChunkedFileExportPlugin as dn, filterByRange as dt, isHiddenCallerNumber as en, pickPhoneContacts as et, db as f, hasNativeFileExportPlugin as fn, heatmapBuckets as ft, buildHomeWidgetSnapshot as g, openAutostartSettings as gn, avatarColor as gt, buildYesterdayCallSummary as h, markNativeMissedCallReturned as hn, totalSpendEtb as ht, checkForAppUpdateDetailed as i, getCallLogSyncPermissionStatus as in, busiestDay as it, computeScoreFromHistory as j, setUiSoundsEnabledStorage as jn, formatEthiopianShort as jt, buildEmptyContactStatus as k, isUiSoundsEnabled as kn, buildHolidayWish as kt, OperationType as l, hasNativeBulkContactsSync as ln, dailyBuckets as lt, isFirestoreOfflineError as m, isNativeCapacitor as mn, topByDuration as mt, useCalls as n, toDialableUssdHref as nn, resolveLinkedContactPhones as nt, isUpdateCheckDue as o, getNativeContactsPermission as on, computePeriodBreakdown as ot, handleFirestoreError as p, hasNativeGoogleAuth as pn, simStats as pt, getUpcomingContactEvents as q, computePrefixCarrierSplit as qt, checkForAppUpdate as r, toWhatsAppPhoneDigits as rn, summarizeLinkedPhoneCalls as rt, buildImportPreview as s, getNativeDeviceBrandInfo as sn, computeTotals as st, CallsProvider as t, normaliseEthPhone as tn, readUploadedTextFile as tt, auth as u, hasNativeCallLogSyncPlugin as un, durationTrends as ut, detectSpamOrFlashCallers as v, openExactAlarmSettings as vn, dayLabel as vt, quietMessage as w, syncNativeHomeWidget as wn, isPhoneLikeName as wt, getEatWeekKey as x, requestPinNativeHomeWidget as xn, formatDuration as xt, findLongGapReturnCalls as y, requestCallLogSyncPermissions as yn, firstGraphemes as yt, canSyncAllPhoneContacts as z, toEthiopianDate as zt };
