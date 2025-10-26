'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "e42fbab01befd4356951c20b7254b80c",
".git/config": "af4475116bda6c89bcaa593de8966bec",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "26572f50f8cd43ee446838b883eb80d7",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "7f60f2061a28586b9ad8041037cba553",
".git/logs/refs/heads/main": "7134bbc0c9b5635516fa9f8194ede87b",
".git/logs/refs/remotes/origin/main": "d0930f7357b713ea813cc54e506ea40d",
".git/objects/00/559eeb290fb8036f10633ff0640447d827b27c": "7fbd4486d5ea862eb2c1d2a07b06b395",
".git/objects/01/1842b856d2844c35f671e492a3793c1dea487f": "9a7fa59443b8925d7b787ea6939b9d2f",
".git/objects/02/85a3816a3ec681973d95978c0870ec43bc5129": "dfcd54a60add66f225f1c119edf3d55a",
".git/objects/04/1abaf63fe66dabcf428d8c18f278ff3e02f744": "030a452079fbb40abd7ae110f00903d4",
".git/objects/05/a9c09613574de9b77071261d4429ad6457f4f3": "ac4627b63d6bbc4a63e59c613b45193e",
".git/objects/0c/f6ec0982ae3bc97b52f4f593fc6a9e37f9897b": "bc6b7de60d274308a8af314673b8be76",
".git/objects/0f/f23f3c67a586fbcfd70bc85b70daea1f30b615": "f8dbbe69c905dbeae7fa5244506e3d16",
".git/objects/12/b7b3c40b5c8dd7d90968d43bac7bc673a6c221": "c1ae18fde79c24e596087332de9a1b13",
".git/objects/1a/d7683b343914430a62157ebf451b9b2aa95cac": "94fdc36a022769ae6a8c6c98e87b3452",
".git/objects/1e/54a86f80eec9b3da9d72d436cef5639fa8dc66": "3ec681bd76761614c211bd24c8cc4cee",
".git/objects/1e/9c68270c79439f76ea8d72c52301fdc56acc83": "169728638cfa13ee5f87499436888328",
".git/objects/21/bac5902f5a7d508a9023d90f32605d3485e57a": "38834234f24685a1e9e53d611c0afd61",
".git/objects/26/860b7298b49becbfb656803bc031c1315767f0": "efbd23dac3bc2b2f687a355a07efcb5b",
".git/objects/28/6a48c5a453d73fb5ce555f9a0656a923e22e96": "99f80d4c240a77ee916c880b7fc4f03d",
".git/objects/30/6942dc5bda024438722d4da845f397d2b10e14": "682a06660c7a1bece06811374e7444ab",
".git/objects/35/de0bc443d6993ff086fd495e57810d370f29a5": "a74c5ac826e8b498a1815469fdef5535",
".git/objects/36/ac46bf8fe6447e722988bf72e830de286ed043": "1bd31accf71b41950faa55cf9ea05575",
".git/objects/44/f188a092bda92a31d87d4984b72eb8de99ca6b": "07baf4fb03f0257a7d4724471bf750fd",
".git/objects/45/2483fc6e8a872ae35a1267b7951ebdfe630464": "c7042f8be8fc508753b915208b627b1e",
".git/objects/45/24e0f0987acf172f87f319a7e6996d623f54c8": "06e1e3918938f7929463c36b9e7c1417",
".git/objects/46/a31a5985b1b4f2f258ea7cde334bde101f70e1": "f9e545dd70682542ee79a43b0ac45214",
".git/objects/49/f7d4b3c7f11575c18da76baf6126af5dc50fd4": "b1f4803b23aff24fe4dfc22efcea9738",
".git/objects/4b/825dc642cb6eb9a060e54bf8d69288fbee4904": "75589287973d2772c2fc69d664e10822",
".git/objects/4c/51fb2d35630595c50f37c2bf5e1ceaf14c1a1e": "a20985c22880b353a0e347c2c6382997",
".git/objects/4e/1a6ebf0c2bcb14c4961e32e9869d099c47c857": "cf2902070895628a08008111ca317b68",
".git/objects/4e/82f2b8edc1ebf0b69674025e5ffcc1c60c4495": "625ed3ef08bac569d97688a4edc2cd35",
".git/objects/4f/0f4ae15e171ce80766c2a6037e71c4225b11a7": "a09b8f963180fb1cd9b95eaa7d10477d",
".git/objects/52/7d1bbb6a8cb1647005c08e52967985d5fff1df": "89a36108c16d8894c21924d4d9ba1f47",
".git/objects/52/c0fda661f705d60633c3fbac4f63ac8dee92cb": "438873b4b1a7a4444546d69ea72e4efe",
".git/objects/53/18a6956a86af56edbf5d2c8fdd654bcc943e88": "a686c83ba0910f09872b90fd86a98a8f",
".git/objects/53/3d2508cc1abb665366c7c8368963561d8c24e0": "4592c949830452e9c2bb87f305940304",
".git/objects/53/e225ee8f69609dab29dc01fdcc9547dc2fa2e4": "27318afb8b3fa87dff16489932ee69a4",
".git/objects/54/1b2d229feae7adbb83b7a4e37f4592f029c738": "a2418a2c271073b908d788c16310ed51",
".git/objects/5a/3e38163f0b4065e77401a9c176d87e278d9f07": "0a97ccc8405d4023d6c24ec5ac76abe8",
".git/objects/5b/07d8aaf4778ec18a378b948346ebeeb32c4d88": "3e6efa2778b2b150a179ca8ea534e38d",
".git/objects/5b/8d0f7028931f15f57d4b9ad448b46921dadf91": "b30e5276fab86a3b131feea30e1e4099",
".git/objects/5e/8448cfdd8ff56e1090bdec7886e124dc40e632": "bb77138b3a7314f7a73f388f2a84d9ad",
".git/objects/5f/efe2e684a0221e1226485056dbb8042a5f3e79": "a82c77a01aee383fc84874872ae60e67",
".git/objects/63/12a3f3711da754b2373931ad2871aa5cb6fa1f": "37ad7502adf9536707f933e168bfcc0a",
".git/objects/68/4293ca5a6ce864f12856ebca15d43abd4d56ae": "10f9bb4807d7be5ce6471ff61cd5e41c",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6b/cdcc27f22e001e46defdfd9e23f224ff65dd67": "624b5324c1f5198f7f6ede95410d5b7b",
".git/objects/6d/f2b253603094de7f39886aae03181c686e375b": "4e432986780adf1da707b08f0bc71809",
".git/objects/70/252bc45c713f08c84a5b00527baa39726c921d": "7b965886607f2fa6640ff78f08793635",
".git/objects/70/a234a3df0f8c93b4c4742536b997bf04980585": "d95736cd43d2676a49e58b0ee61c1fb9",
".git/objects/73/5fe05d2d9072b1c725a7c5304bd56445371b1e": "60897b768b1848dede52743f3835bccd",
".git/objects/73/c63bcf89a317ff882ba74ecb132b01c374a66f": "6ae390f0843274091d1e2838d9399c51",
".git/objects/74/b46827106504291124f11684c8b4e0c76bf8e2": "4c31b8839300f20e646b908b065bcf61",
".git/objects/74/c726e32781bc2c0a83170f6800c0ef4cb9ddcf": "69a43282cb8038fd0577dc0529e5d6cb",
".git/objects/75/7ea94595beb63ea87a6ddae767a210f120fefa": "1c5fe3bbea15d63a567a439ffc55d95e",
".git/objects/79/e5e4865e6faf8d5736990f341b70521448298c": "33482d6f124127c04d409fb2c5d49127",
".git/objects/7d/1545c1f86b6fea712da74a5f4ba0179be30e39": "b2cdfa7823f99423a684fe67a7e59f06",
".git/objects/7e/0f9427c03a9b2431d25384e7e3a8216d0fc65e": "7de30759ee5b6c0ed73201cdbf2c99d4",
".git/objects/83/78bfad26c8d2e679d73f30e6957f84f8e5a09a": "2b2b2e9063e16dff7f43afbc28adae0d",
".git/objects/85/5850e8d397908402a1af0cba24d79d26224a36": "1b6d5b7ac48ea02a2e1f3b8a67fd390b",
".git/objects/86/34a97c911ebed728ca5d3ca1ecbd526e7e6533": "a19c71a985a50a082c95d30c9c7ade17",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8e/3c7d6bbbef6e7cefcdd4df877e7ed0ee4af46e": "025a3d8b84f839de674cd3567fdb7b1b",
".git/objects/93/435f7f2f79843dffced0b68482ed8eefc5027a": "d5f492835540109b68015f8a068bad44",
".git/objects/93/99827351494acff909949a40e1bba7c3de1405": "d655a410f674643dc8730b9f2e36ebbe",
".git/objects/94/622ed95718cd79102b56bc4423a2d5d4237a40": "8547ac5209ae88266d9c8eeb4bd9cd36",
".git/objects/9b/d3accc7e6a1485f4b1ddfbeeaae04e67e121d8": "784f8e1966649133f308f05f2d98214f",
".git/objects/9c/7ae6b65f000057ccbfedd1bfe068637a421a95": "b90c8e1b88d9e5d4a57d1ac7a4ada632",
".git/objects/9d/a6757e1e2b7a045058d3444cec6042b025fa1f": "d9ed2e63c37e0d9b4378665428a09035",
".git/objects/9f/0c71b70a49664ced448c63edc9c4ff2bf8cf4a": "bfe12b0c8078a4f477699ecebf5fd96c",
".git/objects/a3/53f9d50441dfec004485db205bb6f3ac13c37c": "a84a505af01881b9e15f5b482eb6cf75",
".git/objects/aa/f3fb6d4143974db91e820f46ea06bb061c308a": "dc43736f96e741d5a3b06d0b30935aa2",
".git/objects/ab/ee98a1c0032d05a43f7dd2d2ded4649afbd4ca": "e17ebd25f0945610c88664161e991833",
".git/objects/af/65ee4529bfab47b8a26e580a487a530fcb821e": "9f96283cf4c845a0adbe4a7ac0a559be",
".git/objects/b4/48a575546aa0eb927a8286bba086f5c0a3c6f3": "eb8376245ec72e842badba3d52900c7d",
".git/objects/b5/1811f245d14fa374daa6d84ac05ffc584ff1af": "a9828ab13b1540c13b0b6fc0a1307bd1",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/b9/6a5236065a6c0fb7193cb2bb2f538b2d7b4788": "4227e5e94459652d40710ef438055fe5",
".git/objects/be/8270bb01f2944d9778ccd665177b0087f5605a": "ad32e162a291b34f30eb7eb17fd0be46",
".git/objects/be/fce6af890a4edf6d3c858878b30c1c2e2cd803": "a6c70daafc28408c562234b3d09e0578",
".git/objects/c2/4ec62a82b9fefd919a6c31594f589d3bb8bb15": "4e3b7492c162bb5eca83b103568ac1f6",
".git/objects/c3/7ca7956c802b37ec06e38c51e018ec0383bcf5": "20c773fd460d632b726dc36038fac37b",
".git/objects/c8/08fb85f7e1f0bf2055866aed144791a1409207": "92cdd8b3553e66b1f3185e40eb77684e",
".git/objects/ca/dcb5d85bd40874b40841a964817fbc6e6a0439": "9b3fc0ae1e75bf40136352fdad5011cd",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/dc/11fdb45a686de35a7f8c24f3ac5f134761b8a9": "761c08dfe3c67fe7f31a98f6e2be3c9c",
".git/objects/df/1586c25c377157194d5b6aa96f80c7ee82253b": "5dde2f0a97ce17f1ce63b8a576d7eb87",
".git/objects/e0/7ac7b837115a3d31ed52874a73bd277791e6bf": "74ebcb23eb10724ed101c9ff99cfa39f",
".git/objects/e2/47c9f08a9c6b3256f14dc60922432cd5d37017": "6baaf5698f3985c83adc68f2c141784d",
".git/objects/e3/71ab66ce69bf478f54b2dc93719f0196a41976": "75ff698caec6a57dc12114b672b920ea",
".git/objects/e6/2450a1f2c465ee824ddda3c2c92188128c9cce": "7c11de59fc6b99c62b1c1af596fff0ee",
".git/objects/e8/88ae0d7bb7994b394ec67e80411282693573b1": "466547412a3f4202a2062b42a6dbdad5",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/f1/a7177bfb36f783255a06014e45588bd964eaec": "b74ffa513d4b2c9ba693de1037bb379d",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f2/c9ebab0d53e1f95e6b4943880321d0dc187ade": "88908e835f3a41103cb8bf0c6848b093",
".git/objects/f3/894cc1770616e118250d5901d35111612c9c5d": "255f8b67a287a1461d3c790cecf0c23c",
".git/objects/f4/68bd5fdf7dd17700aced9789c20ec9d0da3b03": "e4732a8d9017dade382e513a7727aca2",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f5/eb4cc8703c09979104465daaf4cfd8ca573ac0": "e171318be34775e3f7a2c0d27c9e1554",
".git/objects/f6/7ffed1605f736ee1bf8e4ecbfb83f3e6d2d177": "075b068c1cf2a8a7642da6a0d7912811",
".git/objects/f7/0343af8d0e778c492fb853e9e77623c8fdb8aa": "339206a09fc8956881bd4f9cc869d34f",
".git/objects/f7/475313f4f8d013547cf04f2e98c5bd4dffbf31": "8f65fbe310987bfa4d8506da6c5d6be9",
".git/objects/fb/b3a845c19f203c8c40e6d2353afaa1c16c2413": "d6bc1a6522404f622c708add1ac7862c",
".git/objects/fd/01d422aa5b7bdbe42fa7c5a5191cb868e643ad": "9d900414ea5c4cc06635eda16e97dab8",
".git/objects/fe/ef09b635e13007ef4f68f76f8608bcea16c859": "262aa35037792cc3bec7860142f1acf1",
".git/refs/heads/main": "689d1c80d439fb660c4e31f0d98554c3",
".git/refs/remotes/origin/main": "689d1c80d439fb660c4e31f0d98554c3",
"assets/AssetManifest.bin": "5d0c702b189e49a050a2692f0f3f7143",
"assets/AssetManifest.bin.json": "02fa926b2d810f9103c61ae2eecface0",
"assets/AssetManifest.json": "457107b492c65a67350b927599f24f50",
"assets/assets/certificates/computer_essentials.pdf": "ccf3718832fd4d7eeec5b995cb95d5aa",
"assets/assets/certificates/Interaction%2520Design%2520Fundamentals.pdf": "95620d5d92f56a2eaac6c4b759e9ef38",
"assets/assets/certificates/practical%2520computer%2520programs.pdf": "ba5eabaa4c9b4ec9f115bcf84d08c46c",
"assets/assets/certificates/UI_UX%2520Design.pdf": "1c108fbfc18f1741627248a02c59431c",
"assets/assets/certificates/User%2520Experience%2520Design.pdf": "e9ddfc10a32c56ce90efb922a917e17e",
"assets/assets/certificates/User%2520interface%2520design%2520principles.pdf": "1a5874bee9d3206f9a6bde93724aa0d2",
"assets/assets/certificates/UX%2520Research.pdf": "b3ce6f5d8d0eb5205bdcb2017ac5d058",
"assets/assets/cv/cv_ar.pdf": "48d451c9da78a390bfc6e6b911bd733b",
"assets/assets/cv/cv_en.pdf": "e6f367b66b79b182ff9d151d8e5ba5a2",
"assets/assets/fonts/Cairo-Black.ttf": "5e8d1abc73e3cb2f4e4f28e8f1266810",
"assets/assets/fonts/Cairo-Bold.ttf": "08f051a1822e014b22374926f1406d01",
"assets/assets/fonts/Cairo-Light.ttf": "8078edb223451b37ee9e678c3b4b2f73",
"assets/assets/fonts/Cairo-Medium.ttf": "700c074c00ff17e59cc58449cfb85e75",
"assets/assets/fonts/Cairo-Regular.ttf": "5dacd3d88fa294c5c6263d4041a34935",
"assets/assets/fonts/Cairo-SemiBold.ttf": "a847fd89b0c852cfaa85478f1ef88612",
"assets/assets/fonts/Poppins-Bold.ttf": "08c20a487911694291bd8c5de41315ad",
"assets/assets/fonts/Poppins-Italic.ttf": "c1034239929f4651cc17d09ed3a28c69",
"assets/assets/fonts/Poppins-Medium.ttf": "bf59c687bc6d3a70204d3944082c5cc0",
"assets/assets/fonts/Poppins-Regular.ttf": "093ee89be9ede30383f39a899c485a82",
"assets/assets/fonts/Poppins-SemiBold.ttf": "6f1520d107205975713ba09df778f93f",
"assets/assets/images/Foodly_delivery_app.png": "dda0001b4d1aeef419862a1b479da92f",
"assets/assets/images/profile.jpg": "5130f39cdb620b68d8661096ed169c7a",
"assets/assets/translations/ar.json": "5094b23b156d4fbee30aed37e5bafb55",
"assets/assets/translations/en.json": "b3f9c2f50073defdd4ca8f315305f69b",
"assets/FontManifest.json": "0237ab950f85027aeec801bd2ff5b897",
"assets/fonts/MaterialIcons-Regular.otf": "985587875ab0804d79ce1a01070eda3a",
"assets/NOTICES": "cccac3e2265f0bbc9ab818263ea0a96e",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/font_awesome_flutter/lib/fonts/fa-brands-400.ttf": "38487008ae854843ceb8217e029e9483",
"assets/packages/font_awesome_flutter/lib/fonts/fa-regular-400.ttf": "9a94e609555a8e1d82b7121e62f11850",
"assets/packages/font_awesome_flutter/lib/fonts/fa-solid-900.ttf": "ca4c0cca40703230c089b8dd20a700ad",
"assets/packages/syncfusion_flutter_pdfviewer/assets/fonts/RobotoMono-Regular.ttf": "5b04fdfec4c8c36e8ca574e40b7148bb",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/highlight.png": "2aecc31aaa39ad43c978f209962a985c",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/squiggly.png": "68960bf4e16479abb83841e54e1ae6f4",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/strikethrough.png": "72e2d23b4cdd8a9e5e9cadadf0f05a3f",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/underline.png": "59886133294dd6587b0beeac054b2ca3",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/highlight.png": "2fbda47037f7c99871891ca5e57e030b",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/squiggly.png": "9894ce549037670d25d2c786036b810b",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/strikethrough.png": "26f6729eee851adb4b598e3470e73983",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/underline.png": "a98ff6a28215341f764f96d627a5d0f5",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "5628c0016514b5a4d53cf11bd00620af",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "387f48984f42fd8b7120d056cd2998eb",
"/": "387f48984f42fd8b7120d056cd2998eb",
"main.dart.js": "1b34f8ec3872bfeb4911e7fb822b2cd8",
"manifest.json": "3fc0a9bbe25990857eaf593afb29bb21",
"version.json": "fb2e0545c95eeb419610e898ebcd9642"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
