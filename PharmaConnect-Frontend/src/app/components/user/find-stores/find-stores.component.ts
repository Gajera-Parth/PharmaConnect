import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-find-stores',
  templateUrl: './find-stores.component.html',
  styleUrls: ['./find-stores.component.sass']
})
export class FindStoresComponent implements OnInit {
  currentLocation: GeolocationPosition;
  medicalStores: any[] = [
      {
        "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA",
        "id": "ChIJZf4HuEkiWksR0VRCruZ1DXA",
        "types": [
          "grocery_store",
          "pharmacy",
          "bakery",
          "health",
          "store",
          "point_of_interest",
          "food",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 492-3240",
        "internationalPhoneNumber": "+1 902-492-3240",
        "formattedAddress": "1075 Barrington St, Halifax, NS B3H 2P8, Canada",
        "addressComponents": [
          {
            "longText": "1075",
            "shortText": "1075",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Barrington Street",
            "shortText": "Barrington St",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "South End",
            "shortText": "South End",
            "types": [
              "neighborhood",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax",
            "shortText": "Halifax",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B3H 2P8",
            "shortText": "B3H 2P8",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRJCQJ+75",
          "compoundCode": "JCQJ+75 Halifax, NS, Canada"
        },
        "location": {
          "latitude": 44.638206,
          "longitude": -63.569585999999994
        },
        "viewport": {
          "low": {
            "latitude": 44.6368468197085,
            "longitude": -63.5710450802915
          },
          "high": {
            "latitude": 44.639544780291494,
            "longitude": -63.568347119708491
          }
        },
        "rating": 4.3,
        "googleMapsUri": "https://maps.google.com/?cid=8074239340571677905",
        "websiteUri": "https://www.atlanticsuperstore.ca/store-locator/details/0369?utm_source=G&utm_medium=LPM&utm_campaign=Loblaws",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 22,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: 7:00 AM – 10:00 PM",
            "Sunday: 8:00 AM – 10:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e1075 Barrington St\u003c/span\u003e, \u003cspan class=\"locality\"\u003eHalifax\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB3H 2P8\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 2379,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/shoppingcart_pinlet",
        "iconBackgroundColor": "#4B96F3",
        "displayName": {
          "text": "Atlantic Superstore Barrington Street",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Grocery Store",
          "languageCode": "en-US"
        },
        "delivery": true,
        "curbsidePickup": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: Closed",
            "Sunday: 8:00 AM – 10:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "grocery_store",
        "shortFormattedAddress": "1075 Barrington St, Halifax",
        "reviews": [
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/reviews/ChZDSUhNMG9nS0VJQ0FnSURaMWIyYmJBEAE",
            "relativePublishTimeDescription": "a month ago",
            "rating": 4,
            "text": {
              "text": "It is super close to the cruise ship pier so it is very convenient. It is huge with wide selection of produce. They also have tons of ready to eat food and bakery. I do not recommend their fried food. Another downside is their self checkout machine are only for card which is less convenient",
              "languageCode": "en"
            },
            "originalText": {
              "text": "It is super close to the cruise ship pier so it is very convenient. It is huge with wide selection of produce. They also have tons of ready to eat food and bakery. I do not recommend their fried food. Another downside is their self checkout machine are only for card which is less convenient",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Septiana Wulandari",
              "uri": "https://www.google.com/maps/contrib/105650781957788773918/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjX6LZijSBREDb1Szd3WiqO6rHKE1vIMD5T00prebQGEL2c=s128-c0x00000000-cc-rp-mo-ba5"
            },
            "publishTime": "2023-10-05T16:33:57Z"
          },
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/reviews/ChdDSUhNMG9nS0VJQ0FnSUNwcTlfa2lnRRAB",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 5,
            "text": {
              "text": "I believe that all basic necessities are here. Wide range of products. This is very convenient to people who work in the ship from the nearby port. I bought some protein bars and whey protein for 50% off! I hope i can come back here again.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "I believe that all basic necessities are here. Wide range of products. This is very convenient to people who work in the ship from the nearby port. I bought some protein bars and whey protein for 50% off! I hope i can come back here again.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "RapPaez",
              "uri": "https://www.google.com/maps/contrib/104986339474323112900/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjWnzvZHH4-B-YdL5Z8X-tq3HcF59zSKKN7wca64OQwEtww=s128-c0x00000000-cc-rp-mo-ba4"
            },
            "publishTime": "2023-08-10T17:34:35Z"
          },
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/reviews/ChZDSUhNMG9nS0VJQ0FnSUQ1MmE3YlR3EAE",
            "relativePublishTimeDescription": "a week ago",
            "rating": 5,
            "text": {
              "text": "We visited on an ocean cruise.  Our waiter on the ship recommended this store.  On approach to the store, we saw our waiter and many other crew members from the ship heading back to ship with bags full of supplies, so this store must be an economical place for them to stock up.\n\nWe found the prices reasonable and the selection excellent.  Our cashier was wonderful -  friendly and helpful.  Bring your own shopping bags or get them from the cashier for a nominal charge, much more economical than the bags on display.\n\nTheir cash registers accept Canadian or U.S. Dollars - we used a combination to use up our Canadian cash before returning to the U.S. at the next port of call.  They may accept other currencies, as well, but we didn't test that theory.\n\nRecommended!",
              "languageCode": "en"
            },
            "originalText": {
              "text": "We visited on an ocean cruise.  Our waiter on the ship recommended this store.  On approach to the store, we saw our waiter and many other crew members from the ship heading back to ship with bags full of supplies, so this store must be an economical place for them to stock up.\n\nWe found the prices reasonable and the selection excellent.  Our cashier was wonderful -  friendly and helpful.  Bring your own shopping bags or get them from the cashier for a nominal charge, much more economical than the bags on display.\n\nTheir cash registers accept Canadian or U.S. Dollars - we used a combination to use up our Canadian cash before returning to the U.S. at the next port of call.  They may accept other currencies, as well, but we didn't test that theory.\n\nRecommended!",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Alan D",
              "uri": "https://www.google.com/maps/contrib/106461773642344118247/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocKqsPC-P8xFkYWs3jTlsjqtTk1yGlaadM3a7WDlIhry=s128-c0x00000000-cc-rp-mo-ba4"
            },
            "publishTime": "2023-10-26T22:27:35Z"
          },
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/reviews/ChdDSUhNMG9nS0VJQ0FnSURwMTg2c3ZRRRAB",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 1,
            "text": {
              "text": "My visit to Atlantic Superstore left me disappointed. While prices were already high, the deteriorating quality of produce shocked me, especially the moldy strawberries at full price. It's puzzling why items nearing expiration aren't marked down or removed. This neglect undermines the shopping experience and contributes to food waste. A store should prioritize freshness, earning customer trust. I hope Atlantic Superstore addresses these issues, offering a better shopping experience that matches its potential.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "My visit to Atlantic Superstore left me disappointed. While prices were already high, the deteriorating quality of produce shocked me, especially the moldy strawberries at full price. It's puzzling why items nearing expiration aren't marked down or removed. This neglect undermines the shopping experience and contributes to food waste. A store should prioritize freshness, earning customer trust. I hope Atlantic Superstore addresses these issues, offering a better shopping experience that matches its potential.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Jameson Curtis",
              "uri": "https://www.google.com/maps/contrib/115126789726698684839/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocKSb6vG4XuvrwzR8g9U6cS3gMIz0HmnxrIvUhziKjjw=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-08-31T00:34:48Z"
          },
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/reviews/ChZDSUhNMG9nS0VJQ0FnSURaamMtT0JBEAE",
            "relativePublishTimeDescription": "a month ago",
            "rating": 5,
            "text": {
              "text": "Easy to get a wide range of basic necessities and food, prices were very reasonable and enough for those on a budget, with higher end prices as well to suit a mix of shoppers. We were very happy with our experience as all the staff were friendly and helpful too.\nThe store was easy to get to, easy to park at and within walking distance of the town and waterfront.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Easy to get a wide range of basic necessities and food, prices were very reasonable and enough for those on a budget, with higher end prices as well to suit a mix of shoppers. We were very happy with our experience as all the staff were friendly and helpful too.\nThe store was easy to get to, easy to park at and within walking distance of the town and waterfront.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Jamie Higgs-Dey",
              "uri": "https://www.google.com/maps/contrib/115763750949592100729/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjXn6G4R4FoHN_1JWvVXbb0OSGjMl3Yg4l_hhUxXYllNlqs=s128-c0x00000000-cc-rp-mo-ba5"
            },
            "publishTime": "2023-10-06T07:13:46Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/photos/AcJnMuG_2bMMszkK7O-kncxU7H_1kRjVFWmWcfxCMYvHILRyQR3GNe_JDqAdm3hu6m-lTn1iXmRR7K8TRJkI-RlOzxJen9kgDzheD91tLrmIIiFVyBM4zlB673H1p_mgAT0Qc7AMrm7ENjPxX6qkNp7q9NKm04EB0fle7XTI",
            "widthPx": 4032,
            "heightPx": 2268,
            "authorAttributions": [
              {
                "displayName": "Terence Lam",
                "uri": "//maps.google.com/maps/contrib/113718937177416422517",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXPoq2k7jJvedcOfPJAyl7rir7L75NjWzlamX91YId8vA=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/photos/AcJnMuE3VbXu7jM4huulWyQMuxxrpP0_Ueiuk7n06yxh5Tj7g7WCPGXjhxZgnXK_g6VkoCYASqzxpBUVQoBuLcCU224XtBGM7MlZCfOfEHX5qd76zG_72_4flgjJwiPr5E_7koHc-A8bozua9_0zh_wIE6JSyLAgFDfUlQg-",
            "widthPx": 4000,
            "heightPx": 2992,
            "authorAttributions": [
              {
                "displayName": "DP Steyn",
                "uri": "//maps.google.com/maps/contrib/108562783738835265122",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXqptcmBpkkjiQprSf1AYOUu27QdAF47V5phqaHywQilyLt=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/photos/AcJnMuEX3MqKw8zQ0sooGBra9qeoREq8c3BN_vpDhGOzB0P3HExFIMqd0GHaJJJekg8nFmD4wYlSBHwc65tw7S3hwIpzSTZtwYWCpUQ3OBfJ18j_621RXDP_Qz9Lg1vKsm-dc7Lhags8ryLgXjKZFMDqv_UtkQzWchlaVDNp",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Baba Sing",
                "uri": "//maps.google.com/maps/contrib/102521371852117374286",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXvAH0D5AKFjabfQKslzT9mY6OClUjTy3P4YjWCm_yLs2le=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/photos/AcJnMuHCwmQt6PFA25lkQ5YmfFHk_csQfqHXVnxcqW2LAMFgZyGAuyoL6bmO32NJw9wBSI9xCWwR1zc3fGunvtb-BkBeTYg4MTCO1AqnirT0dgVQwv-i53dxtD8UuUx9k5ZQQZhaDaIPh5WMbUURVrlEDyD2IA1l-vYGWBSw",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Media Account",
                "uri": "//maps.google.com/maps/contrib/115751389186836173433",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVODrnanV_bGPnIa54_HoXYGvYoDFEEQHBhayjT-7s3TBw=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/photos/AcJnMuG-lor7r3NndsABXdOotjETaV8Fo21QdU4qAa3N0lE1kODvNY74qWXRsz9Z7tb7SZvuc8siyQLoBtJti_wujfCw41vV5ZeWzhIQW7kno0ohabqlaNWRfHf8gWijmI8-xRfeTKRBnnnQ5wR0_KiAVc4-bR0xKeHvZbIQ",
            "widthPx": 4000,
            "heightPx": 2992,
            "authorAttributions": [
              {
                "displayName": "DP Steyn",
                "uri": "//maps.google.com/maps/contrib/108562783738835265122",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXqptcmBpkkjiQprSf1AYOUu27QdAF47V5phqaHywQilyLt=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/photos/AcJnMuErcjffGcOkL4zWpl_10cBwhGtO9ncjPoRA6iE9P3KrKdckCPTeLnkiFb4mt3sosDK9HBQdnezZjv-X35gUP_eRJRSAEvNxMTb8tXPqZYVE-VJ7M7RO6L7mt-D4uCiMfAZg6n-mEvqHk2jvipt2NHh9an3yQYKxnHAF",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Thiago Andrade",
                "uri": "//maps.google.com/maps/contrib/100247182080374805499",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVolPbutGoGQV4WJ8A8EITJagmhEFHlNa1rdvU_yEXLheE=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/photos/AcJnMuEzxd--Fs2u-uGm4XMC_P_OhqqFEGkn4jJvksukqMccOjaJvdjp5xaD17G0jBd3K_AppZhoJuNonth-_Zk9Dw4QK_0vCwcQ3R_ebj-CkghGkw0jgFMLAg-sSZ3rHeIHxO-oQ-JYTbph7TqHpzdjjWTiINIoH8GaUxIB",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Jeff Kahane",
                "uri": "//maps.google.com/maps/contrib/100932883655245061694",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjX0gx7HzO7gi4rAkUMfc_-beaJskbPSCdvvtAI2RAmm5HTr=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/photos/AcJnMuHiz5aiWPVvOuecUGU7Os40y1Z-t4jhc6Kz-ssBcNlT2Dd2ZDUJ9NGQFfMBSeWsiPX5BQPAPSM1OKalO8IVWSnTRDLoJGF5dc4yrK5LKP8LU-03Y3MDkJDmpzJVjmcqyHzTDivoO_cKslxzNNCJlyZ8F-4bTKtG3hF4",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Dalia",
                "uri": "//maps.google.com/maps/contrib/113226485747986195160",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocKnRKaAqsy2J7DofoARtWFjMVgBGLTOLY_MpnwykveINCM=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/photos/AcJnMuE1Pr1KylZO79QlbMMJrXbSbRcwXwh3SY7O7EiAnzlsBw0yVWiXei0DdqT7qvuxEStf9Mh96ZPdLwd_ETJm9OmsQj2iQtbUq6KsNK-c5NST55ghs9ZhWChObJMzRoZbnFeTM-xtqPsuxxkogKUKVCAQhxfueqOkdXp9",
            "widthPx": 2048,
            "heightPx": 1372,
            "authorAttributions": [
              {
                "displayName": "Heinz W. Hort",
                "uri": "//maps.google.com/maps/contrib/108939836354590510740",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXBWcJKeUJNeNQBZ0KoQFCFjil1nPnk0iVTGQCvrDuJDw=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJZf4HuEkiWksR0VRCruZ1DXA/photos/AcJnMuE_EY39iRksTGBblFpO968PBzI5lgAXauOSKvSL44gPftwdiRefXOVrqtW2TJdpwu9qIVJ6GZNUAGCyYItvGBfO_QaHxcToAeY83p_c3VPDxaO_mH1rCaYvtfC1zGgaDyj6Qleh3T-sV2RmFXUnmYzJzu3MYat6y68r",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Nury Lopez",
                "uri": "//maps.google.com/maps/contrib/116620771935178690023",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocILA3Tk8IzMiVZhg4AY0cZyvlKAHKjB48ra25p6sBzU=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI",
        "id": "ChIJud6OPPEhWksROeoBPWkWxAI",
        "types": [
          "grocery_store",
          "pharmacy",
          "bakery",
          "health",
          "store",
          "point_of_interest",
          "food",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 453-1080",
        "internationalPhoneNumber": "+1 902-453-1080",
        "formattedAddress": "3601 Joseph Howe Dr, Halifax, NS B3L 4H8, Canada",
        "addressComponents": [
          {
            "longText": "3601",
            "shortText": "3601",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Joseph Howe Drive",
            "shortText": "Joseph Howe Dr",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "West End",
            "shortText": "West End",
            "types": [
              "sublocality_level_1",
              "sublocality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax",
            "shortText": "Halifax",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B3L 4H8",
            "shortText": "B3L 4H8",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRM95F+32",
          "compoundCode": "M95F+32 Halifax, NS, Canada"
        },
        "location": {
          "latitude": 44.6576331,
          "longitude": -63.6274083
        },
        "viewport": {
          "low": {
            "latitude": 44.6563383697085,
            "longitude": -63.629066130291505
          },
          "high": {
            "latitude": 44.6590363302915,
            "longitude": -63.6263681697085
          }
        },
        "rating": 4.2,
        "googleMapsUri": "https://maps.google.com/?cid=199308924762057273",
        "websiteUri": "https://www.atlanticsuperstore.ca/store-locator/details/0379?utm_source=G&utm_medium=LPM&utm_campaign=Loblaws",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 21,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 22,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: 7:00 AM – 10:00 PM",
            "Sunday: 8:00 AM – 9:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e3601 Joseph Howe Dr\u003c/span\u003e, \u003cspan class=\"locality\"\u003eHalifax\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB3L 4H8\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 2435,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/shoppingcart_pinlet",
        "iconBackgroundColor": "#4B96F3",
        "displayName": {
          "text": "Atlantic Superstore Joseph Howe Drive",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Grocery Store",
          "languageCode": "en-US"
        },
        "delivery": true,
        "curbsidePickup": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 21,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: Closed",
            "Sunday: 8:00 AM – 9:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "grocery_store",
        "shortFormattedAddress": "3601 Joseph Howe Dr, Halifax",
        "reviews": [
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/reviews/ChZDSUhNMG9nS0VJQ0FnSUNKcnFuZFF3EAE",
            "relativePublishTimeDescription": "4 months ago",
            "rating": 5,
            "text": {
              "text": "Atlantic Superstore is our family's top choice for grocery shopping. It is conveniently located, has a spacious layout, and offers a wide range of products. The food items here are fresh, delicious, and reasonably priced. There are often great deals on beef, chicken, and pork. Additionally, they have a variety of Asian products available, such as soy sauce and instant noodles. We are extremely satisfied with Atlantic Superstore.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Atlantic Superstore is our family's top choice for grocery shopping. It is conveniently located, has a spacious layout, and offers a wide range of products. The food items here are fresh, delicious, and reasonably priced. There are often great deals on beef, chicken, and pork. Additionally, they have a variety of Asian products available, such as soy sauce and instant noodles. We are extremely satisfied with Atlantic Superstore.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Alex Nguyen",
              "uri": "https://www.google.com/maps/contrib/103379231949604891475/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocLKaFrCYpzQ6q4mCWerS43B77jG1u-DbflmgsxBIFpv=s128-c0x00000000-cc-rp-mo-ba2"
            },
            "publishTime": "2023-06-27T14:20:05Z"
          },
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/reviews/ChZDSUhNMG9nS0VJQ0FnSUQ1cWNMVlN3EAE",
            "relativePublishTimeDescription": "a week ago",
            "rating": 5,
            "text": {
              "text": "Great Superstore! This store is always very clean, well-presented and easy to shop. Navigating the isles is very easy, and shelves and produce are always well-stocked. We also have a great experience at the customer service counter. Staff are always friendly, attentive, and helpful. Parking lot is easy to get in and out of with lots of parking spaces.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Great Superstore! This store is always very clean, well-presented and easy to shop. Navigating the isles is very easy, and shelves and produce are always well-stocked. We also have a great experience at the customer service counter. Staff are always friendly, attentive, and helpful. Parking lot is easy to get in and out of with lots of parking spaces.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Armando Shaffer",
              "uri": "https://www.google.com/maps/contrib/116167229423291743609/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjXLuWEomAkSyWRZUuSalnipitvK6ldqZuvP0QU3CX7u9w=s128-c0x00000000-cc-rp-mo-ba5"
            },
            "publishTime": "2023-10-26T12:47:41Z"
          },
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/reviews/ChZDSUhNMG9nS0VJQ0FnSUNaaUtEY1BREAE",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 5,
            "text": {
              "text": "Clean organized lunch trays! I had cheese and grapes for $6. Lots of cheese! Grapes were fresh",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Clean organized lunch trays! I had cheese and grapes for $6. Lots of cheese! Grapes were fresh",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "scott",
              "uri": "https://www.google.com/maps/contrib/100151716007140071475/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjVykw4GskYx0yvKqh2wd3lB-7E7IG_ehDHG-c2ITH2otkOq=s128-c0x00000000-cc-rp-mo-ba5"
            },
            "publishTime": "2023-09-02T22:13:43Z"
          },
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/reviews/ChdDSUhNMG9nS0VJQ0FnSURwNUpHZzlBRRAB",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 5,
            "text": {
              "text": "The staff are always ready to help. The store is always clean. Shelves stocked with items in their proper place. Signage is very visible, you are not guessing where the product is supposed to be. Checking out is always fast, and cashiers are courteous. Thank you Superstore.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "The staff are always ready to help. The store is always clean. Shelves stocked with items in their proper place. Signage is very visible, you are not guessing where the product is supposed to be. Checking out is always fast, and cashiers are courteous. Thank you Superstore.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Ivan Boyd",
              "uri": "https://www.google.com/maps/contrib/115925799473937781256/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocL7CctnWIAMj2bxHbzYJwxIFmJcMC9nSYsPsULdvWuJ=s128-c0x00000000-cc-rp-mo-ba3"
            },
            "publishTime": "2023-08-16T15:03:58Z"
          },
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/reviews/ChdDSUhNMG9nS0VJQ0FnSUNaMWJXVzdRRRAB",
            "relativePublishTimeDescription": "a month ago",
            "rating": 5,
            "text": {
              "text": "I have very pleasant experience today with TIM in pharmacy section,\nVery friendly and professional guy TIM answered all my questions.\nAnd helped me pick the right eye drops.the way he deals with customers  is amazing.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "I have very pleasant experience today with TIM in pharmacy section,\nVery friendly and professional guy TIM answered all my questions.\nAnd helped me pick the right eye drops.the way he deals with customers  is amazing.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Asif Zarin",
              "uri": "https://www.google.com/maps/contrib/100083183681143266693/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjX0MVB5UOJ0aHGvf3UowfaQgjNVrYsIS-kuv-EaAdQ7nBU=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-09-15T00:02:58Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/photos/AcJnMuHQeVmS1C68UnLxq_fwG_cgS4o4fxZOZ15tw0cyWlw91jcy1kJA1frBWmgkvgbMGwMjoraWx4i1mmkCcQifIem1_zG8XzhCPL1Vlex9BVdLL8bfw5y2jqQ_YZsYpoo9oHTxxWAxh6xQyul8x7hfptZ8HpHpsWffIUlj",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "When In Halifax",
                "uri": "//maps.google.com/maps/contrib/114246746237685323266",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXGeiyDpKi2oCIjibV-S7m3Z_V6VIsRNHOoMYWD_aefsw=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/photos/AcJnMuGMPD6L7HUaw2ZxmY2dIbnONuPrRuSfKA4hayx0CapPxoKDm2ONI7LkQab33yLY8M8Ja3KlS9SUJZENdunnJPrN0LghXOXPc9oHD-Zh_f2svawCBEBnH84LvIAY6WYNWuJ2wrndgTuhYQ0OJD8DMvYsEsfG2UYcP97u",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Chris Swift",
                "uri": "//maps.google.com/maps/contrib/113820172543061910896",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocKtglcMJ26GhWAKGUAG2Gny4RHgTsZ7HwNrd9vNW-Ie=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/photos/AcJnMuH6kN-5lJYYpVEgYeVB4wLTO3Ldd_06Jz1P_c-hDQFterNt6H2uNBiOoY54sybvMWHsFyNF4Wm2zU1q4MX3mTuOA6LUMr6K98HdyMy7zn-2DzV9cLIWc659-cdJnz73hr9_pVH1Wk4nV_APtLn6kBAMJTsw65XSOoQd",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Rajasekhara Reddy",
                "uri": "//maps.google.com/maps/contrib/109947694904823183465",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWf15azn1DAzeccck_v1uw9yxbI0QSTv8lzNKozZ7F8FBM=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/photos/AcJnMuFpwVutydHnXt6YJMyH9LMSSbpmS-OD9tAf8IRH7Ne1S1uAulomaBoeRyCylzaurIfx2Dwxr4VgSrZeDGXNPrZFOTti7E2O5IoA9TtrAAt2qMccqGfU917tpbGT6GQOB9gQHuVM_rKFlQFzh8RVZcn2u_BpZJhXrT6F",
            "widthPx": 4000,
            "heightPx": 1824,
            "authorAttributions": [
              {
                "displayName": "Peter James",
                "uri": "//maps.google.com/maps/contrib/102746942079123621009",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXCJLCVzNdlBEDm-sVI5FGFDyEd7W0sN2QnIDripJG21eSw=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/photos/AcJnMuFMQR93vjLDnUce9kej0OjL9o8HdtYiauSUkAijElUHZrcpxIoFManqXHzfoo0ASfecqOZO6XMpGrkK8-AALSRs3bWqh304nxXnQXqOuTipJc6dSAIOfs1v0PXdcXqSkiDfTyYh6FUIzK_Qpf0jvj-WxAimKjRs53CI",
            "widthPx": 2208,
            "heightPx": 576,
            "authorAttributions": [
              {
                "displayName": "William O'Brien",
                "uri": "//maps.google.com/maps/contrib/109480190398400914264",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVqhjLddegGhT3xX3bHTrscex1OAh_NRy8nGzNcrKZrOIPK=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/photos/AcJnMuGLuokQ3B5__Ye8IcJ4J9PvwGGkbA2rZYxXB1Tx7elddqPHn-U1uFp7W4Ozf-wLSOAy_MJOSJzNsSgTgLVX-8XxArRqmJoFy1fN5uxYlax4D87bRqpEJd4pNJa9zdv5IjiDjPvFxjNPGCnzIvVacyCHoAHrLzFImQU-",
            "widthPx": 2252,
            "heightPx": 4000,
            "authorAttributions": [
              {
                "displayName": "P Lem",
                "uri": "//maps.google.com/maps/contrib/117847053705273787812",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVo9-iDqIN4zL0FUBDS0Hx5HPEh0O2mkbz95LdV8REYp4PA=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/photos/AcJnMuGubcaXzs-gqTq57UejrtwcMwA31Ebq3N5ww1kFkz5W3Y98RTfWz09L7NRbLbIR5A97KrueCsQoc-nF55rwQCQeLtPmgbYOYCkf2lCChcK7SVdob9tkaEBsVz57LGEBUl63Zdu0fmvgAL2ifyhRji1-42mT7hhux2ch",
            "widthPx": 3648,
            "heightPx": 2736,
            "authorAttributions": [
              {
                "displayName": "When In Halifax",
                "uri": "//maps.google.com/maps/contrib/114246746237685323266",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXGeiyDpKi2oCIjibV-S7m3Z_V6VIsRNHOoMYWD_aefsw=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/photos/AcJnMuGPUM0N67D9jQkfuqwgJUjZ2EKKwXTo7VdHgl583iy87L0-p3CH6LnJbuz6oeOGqyrbsme1bdZVOrque4bGkUx1fPiPLVGedkaPdsPcEgBWPJy-te0KFeeuXffpyeakFVLynLqG11nml2qhcOeFlC8oX9LEUB_lriOH",
            "widthPx": 5312,
            "heightPx": 2988,
            "authorAttributions": [
              {
                "displayName": "Dan Brennan",
                "uri": "//maps.google.com/maps/contrib/105700489164069384999",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXuS2z2Xndq9MjpudNzkcGw9hbJmjfju_f9kJqLdNe_OvRh=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/photos/AcJnMuFQHjZWZ6KqiwhMcQZvGlBzbMallhQXx0DMBD9THIJkVTX1vKElkXvtophbEKTfIwSQwyOcKWNt3esB7FHmgcXV1frrgwToLuJX42nMx_TNN5Uw9urNlUSUpYkLRZm_W14FCxvF9GouxZMPrJvtWAZBkTs7rjI9_P_M",
            "widthPx": 2252,
            "heightPx": 4000,
            "authorAttributions": [
              {
                "displayName": "P Lem",
                "uri": "//maps.google.com/maps/contrib/117847053705273787812",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVo9-iDqIN4zL0FUBDS0Hx5HPEh0O2mkbz95LdV8REYp4PA=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJud6OPPEhWksROeoBPWkWxAI/photos/AcJnMuGLm8otSk4c8ABBEGwn1EBlISD7aPap7gpFO84FFkjL7yoUoMQGE6ppie4qTzzZWzOeejkK_MyNoOcDw7JyfX6B2X9DH6Wlzn7lgZuGGRTQ39EW9WYiNhqLdHwQTvIQs-UIdUBDSiwgk9V8Dr4_YO4HbAEoJdZuDFPO",
            "widthPx": 2252,
            "heightPx": 4000,
            "authorAttributions": [
              {
                "displayName": "P Lem",
                "uri": "//maps.google.com/maps/contrib/117847053705273787812",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVo9-iDqIN4zL0FUBDS0Hx5HPEh0O2mkbz95LdV8REYp4PA=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4",
        "id": "ChIJEQhEzHYhWksRiogKPWU7pR4",
        "types": [
          "grocery_store",
          "pharmacy",
          "bakery",
          "health",
          "store",
          "point_of_interest",
          "food",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 455-7800",
        "internationalPhoneNumber": "+1 902-455-7800",
        "formattedAddress": "6141 Young St, Halifax, NS B3K 2A5, Canada",
        "addressComponents": [
          {
            "longText": "6141",
            "shortText": "6141",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Young Street",
            "shortText": "Young St",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "North End",
            "shortText": "North End",
            "types": [
              "neighborhood",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax",
            "shortText": "Halifax",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B3K 2A5",
            "shortText": "B3K 2A5",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRM95V+FW",
          "compoundCode": "M95V+FW Halifax, NS, Canada"
        },
        "location": {
          "latitude": 44.6586285,
          "longitude": -63.605220700000004
        },
        "viewport": {
          "low": {
            "latitude": 44.6572312697085,
            "longitude": -63.606485480291511
          },
          "high": {
            "latitude": 44.659929230291496,
            "longitude": -63.6037875197085
          }
        },
        "rating": 4.1,
        "googleMapsUri": "https://maps.google.com/?cid=2208236498296932490",
        "websiteUri": "https://www.atlanticsuperstore.ca/store-locator/details/0354?utm_source=G&utm_medium=LPM&utm_campaign=Loblaws",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 22,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: 7:00 AM – 10:00 PM",
            "Sunday: 8:00 AM – 10:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e6141 Young St\u003c/span\u003e, \u003cspan class=\"locality\"\u003eHalifax\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB3K 2A5\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 1495,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/shoppingcart_pinlet",
        "iconBackgroundColor": "#4B96F3",
        "displayName": {
          "text": "Atlantic Superstore - Young Street",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Grocery Store",
          "languageCode": "en-US"
        },
        "delivery": true,
        "curbsidePickup": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: Closed",
            "Sunday: 8:00 AM – 10:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "grocery_store",
        "shortFormattedAddress": "6141 Young St, Halifax",
        "reviews": [
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/reviews/ChZDSUhNMG9nS0VJQ0FnSUR4cXM3TFFBEAE",
            "relativePublishTimeDescription": "5 months ago",
            "rating": 4,
            "text": {
              "text": "Was disappointed to see that Super Store has taken down the plexiglass that protects the cashiers.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Was disappointed to see that Super Store has taken down the plexiglass that protects the cashiers.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "BL Smith",
              "uri": "https://www.google.com/maps/contrib/118422685816024685148/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocL9RZAxeg_CqJPNm49WZtkGKQTF5L-AsnNpzJQ2cA7u=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-06-06T02:49:59Z"
          },
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/reviews/ChZDSUhNMG9nS0VJQ0FnSUNoaTdUZVZnEAE",
            "relativePublishTimeDescription": "8 months ago",
            "rating": 4,
            "text": {
              "text": "Very clean, well organized store. Standard Loblaws food selection.\n\nCheck out all of my honest Google reviews. My photos have over 12,000,000 views.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Very clean, well organized store. Standard Loblaws food selection.\n\nCheck out all of my honest Google reviews. My photos have over 12,000,000 views.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Dean Zimmer",
              "uri": "https://www.google.com/maps/contrib/111699104549529932391/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjVmja-DjvePdMB8MN1-ypMxWameum4y89AaddIcZKMav_5f=s128-c0x00000000-cc-rp-mo-ba5"
            },
            "publishTime": "2023-02-22T00:55:56Z"
          },
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/reviews/ChdDSUhNMG9nS0VJQ0FnSUNabEtYeGdnRRAB",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 4,
            "text": {
              "text": "Typical superstore.\nHas what you need and you can collect PC points.\nDid not find cooler bags which was very annoying as we had cold items we’d purchased and no safe way to transport them.\nClean. Friendly service.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Typical superstore.\nHas what you need and you can collect PC points.\nDid not find cooler bags which was very annoying as we had cold items we’d purchased and no safe way to transport them.\nClean. Friendly service.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Vikki Pink",
              "uri": "https://www.google.com/maps/contrib/118341691438562034492/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocJ3xcAgbth7qSxm6-YxPvAxZ7P4apyZX4F20sjHp9sd=s128-c0x00000000-cc-rp-mo-ba5"
            },
            "publishTime": "2023-09-04T23:00:06Z"
          },
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/reviews/ChZDSUhNMG9nS0VJQ0FnSUR4dVp2cU1nEAE",
            "relativePublishTimeDescription": "4 months ago",
            "rating": 4,
            "text": {
              "text": "Good support for fresh fruits and vegetables. Prices are little higher than other supplement. Very few staff is available for help. Many a times couldn't find the items which were on deal.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Good support for fresh fruits and vegetables. Prices are little higher than other supplement. Very few staff is available for help. Many a times couldn't find the items which were on deal.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Glany Saldanha",
              "uri": "https://www.google.com/maps/contrib/104199819764446399692/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjVlpru4LD9N6-ptlQe4_-3A7UONyChDs9QL7TYbEEY84N8=s128-c0x00000000-cc-rp-mo-ba6"
            },
            "publishTime": "2023-06-11T17:28:04Z"
          },
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/reviews/ChdDSUhNMG9nS0VJQ0FnSURabUx1THVRRRAB",
            "relativePublishTimeDescription": "a month ago",
            "rating": 4,
            "text": {
              "text": "Lots of items at a convenient one stop. No travel size toiletries available here. Cashier was kind. Will return.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Lots of items at a convenient one stop. No travel size toiletries available here. Cashier was kind. Will return.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Todd Thom",
              "uri": "https://www.google.com/maps/contrib/100965657930687987462/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocKwrZ8lOfweziL96tObk-sNjFT86iW3cr029FxpM1qf=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-09-23T19:52:04Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/photos/AcJnMuHO7ZzepRdHlgpABcS-WON_D5aKqG--qkgGqqJF0pI1ihCUh_F-Bc4hkle9Fku08hwzxM0UhilYbPyqeH15OZlgkzgkoPvBLH5Pj0BCNBRqHrIiEUc-leMTsgPRtqfDW7bTWNhNzHQ-pMlDKnhB0NHlHmSiOG5xBg2Z",
            "widthPx": 2613,
            "heightPx": 951,
            "authorAttributions": [
              {
                "displayName": "Robert Abraham",
                "uri": "//maps.google.com/maps/contrib/114405018215229469215",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUyBOpiEIbJohOBTIKZhXKVSb3ediOmQSZ5xnP4ArRvbZdq=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/photos/AcJnMuHQ_a-nu5lvxy7xxkpiXsXkkhhxbpBULt0yvYdPONoBD6HzlDnnKkQZe9MElzHhmERVkXtH5uzGz57N5wVIZhbhiX5xzFT7zsiN4bM2VqPV7eoNMHaQboqZt3bQVHlq2IKjB29y5sKAktvzwF7wkYiLbjGYt5QRFhM6",
            "widthPx": 1920,
            "heightPx": 1080,
            "authorAttributions": [
              {
                "displayName": "Susan Sharpe",
                "uri": "//maps.google.com/maps/contrib/116745500577912634924",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocLZVsWU8UIU6CPrAwniGhXhUHMQPSyxHYv7cgkyPG_0=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/photos/AcJnMuG4hKDIQEkhnT1R_QLPPb-guJ8g8q4mv6Fsm20sdebILY7dtbqKiVbRzmARPsNgsY14o3YpNhK92ufMpsj316vj5rC64ckSkCOTlpp0ILoL_EnUaHgjJR2zvHmKjJMRdZbGkQ3H1njOggNJaaNSRAIKFgpNmjdKHuAW",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Qasem",
                "uri": "//maps.google.com/maps/contrib/115791047721451894570",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWUmpNvGVx9KEj7CzWYBXXznwcfKkcGPcoiiSot_zy-ATg=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/photos/AcJnMuHPZU0xZttwxlrWf5p9I7gXh23M8pVF1--4paF79_AioSkM_ujNEUI12i_A_N1czpY5ZB9UXbbZuSgMYZyVinLc69LdKnea_8nOS5PW0buVAK1eaYVXVDT1CXVJ5LOC9HzhJu6aaVoEuSF0zceRtihSDFFD8rtBs_Cn",
            "widthPx": 3264,
            "heightPx": 2448,
            "authorAttributions": [
              {
                "displayName": "Anoop Shankar",
                "uri": "//maps.google.com/maps/contrib/111856908010946617468",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXXzPbEMwPEGs6JVEvHnDBr-rAAE_TytAENeJfe_QJYV-O1=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/photos/AcJnMuH_DbgweL8b22GxH8MVIYpkCQHDPemsAuCldZC8APsJl9O5n61Osk7cpS5FtCvtD_eJ3jOx99QS4aljRl5LwO8G2Sqc4ChG7sf94k62qo4WCyEyg37PgHm7aHqDF_7moqFIQiAyVL_l38_AqNa6ASfccAqrvWnSGFtf",
            "widthPx": 4048,
            "heightPx": 3036,
            "authorAttributions": [
              {
                "displayName": "Jason Merry",
                "uri": "//maps.google.com/maps/contrib/101517590231600343830",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjU5aW_0pfRUounzxsJ-UI53-L9klFAjWJMwyxRto0l1jS--=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/photos/AcJnMuEcPmo4CQTena-U8dNAqnlZE3r9tfDS7gAVquuOjw2rczO9B-G_ick0C9peDFOQBInNpgjk6d4vhHP8pRWO5G97asocwKhwpX7zwsA_IZ97Q2aPAb8m07QL0W6ymODVFgNehqlx95g9eQyteVngmQiUb7JbDEh2NEA9",
            "widthPx": 3492,
            "heightPx": 4656,
            "authorAttributions": [
              {
                "displayName": "Byung Don Jang",
                "uri": "//maps.google.com/maps/contrib/110283806464517525682",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWM4fBauMjG4mG8S_sAbgbjcdy9sxHt9L1VvogxaY6l1aWi=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/photos/AcJnMuFw9fnhTYJQY6lECI6z5UtiJcZVxd1VI6o2QFrt8dJfw7S3MnFAaHp7Au9slme0ZwHAxn9YCWYcHWLvCRyrdAw552s0CXWGARSeZJdBt_oCGoWQztMQm_jwdg-Lynh4jJpQpnOwM_0gPEu2y9F5l3T56O66QXsUYoS1",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Qasem",
                "uri": "//maps.google.com/maps/contrib/115791047721451894570",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWUmpNvGVx9KEj7CzWYBXXznwcfKkcGPcoiiSot_zy-ATg=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/photos/AcJnMuGCAozwJngxz39wkzkXnYomwzzn3sqzCNWCOeB8gWIMPIl1oZ7QhMsCvAWU1PDiEzIcd9WeB25-JDYhOSkoYCPC_7OcPAixfqf8DT7oVWydYRtr2ekPqLVRyuIBFkl8tzOOnAt8warj08OpPh4xW-CxycTiAYwpjEde",
            "widthPx": 3264,
            "heightPx": 2448,
            "authorAttributions": [
              {
                "displayName": "DP Steyn",
                "uri": "//maps.google.com/maps/contrib/108562783738835265122",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXqptcmBpkkjiQprSf1AYOUu27QdAF47V5phqaHywQilyLt=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/photos/AcJnMuGuaHYe7MZu5Rh48y4OGrU2NbywAJIYrm1CqgQ-RSshS_AESEUcaT0YXu-QeL8NGz0Z3AgFiFq_MaVx0oxfSXIR_O8lmi7WssCyTEb2hG0mAEyKIjP6APkKRwJeYShlmJaIrzNCy8hh0t_FtLxq_EQDhyWj3ZmDQ2eI",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Qasem",
                "uri": "//maps.google.com/maps/contrib/115791047721451894570",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWUmpNvGVx9KEj7CzWYBXXznwcfKkcGPcoiiSot_zy-ATg=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEQhEzHYhWksRiogKPWU7pR4/photos/AcJnMuEIIx39MZhuAtyyLvuOuUHF4MTOI6mgsF3YhLzrPzx-NGcuofUH_3IGFTQ64DMpINkHpgmieYxHqbHnYjje8VXJJ_bkibJOPl4_zBKrMzc_Cd8HJSLT8vwQna5ibQ7BS0l0MZ4z9XHsCiS3Ti1NWU9f_OpcKXAWKVsF",
            "widthPx": 3836,
            "heightPx": 2877,
            "authorAttributions": [
              {
                "displayName": "Mitchell",
                "uri": "//maps.google.com/maps/contrib/113176259353249179848",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUckMp4uu7r67zzEQ1plFkunVGVVtP8qeaskpZ_uErSaHZy=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJR2otAioiWksRrjNF5VEqABY",
        "id": "ChIJR2otAioiWksRrjNF5VEqABY",
        "types": [
          "grocery_store",
          "pharmacy",
          "bakery",
          "health",
          "store",
          "point_of_interest",
          "food",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 425-1498",
        "internationalPhoneNumber": "+1 902-425-1498",
        "formattedAddress": "6139 Quinpool Rd, Halifax, NS B3L 4P6, Canada",
        "addressComponents": [
          {
            "longText": "6139",
            "shortText": "6139",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Quinpool Road",
            "shortText": "Quinpool Rd",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "West End",
            "shortText": "West End",
            "types": [
              "sublocality_level_1",
              "sublocality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax",
            "shortText": "Halifax",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B3L 4P6",
            "shortText": "B3L 4P6",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRJCW4+G7",
          "compoundCode": "JCW4+G7 Halifax, NS, Canada"
        },
        "location": {
          "latitude": 44.646274999999996,
          "longitude": -63.594339
        },
        "viewport": {
          "low": {
            "latitude": 44.644935069708495,
            "longitude": -63.5956928302915
          },
          "high": {
            "latitude": 44.647633030291495,
            "longitude": -63.592994869708484
          }
        },
        "rating": 4,
        "googleMapsUri": "https://maps.google.com/?cid=1585313600061649838",
        "websiteUri": "https://www.atlanticsuperstore.ca/store-locator/details/0383?utm_source=G&utm_medium=LPM&utm_campaign=Loblaws",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 22,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: 7:00 AM – 10:00 PM",
            "Sunday: 8:00 AM – 10:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e6139 Quinpool Rd\u003c/span\u003e, \u003cspan class=\"locality\"\u003eHalifax\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB3L 4P6\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 1259,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/shoppingcart_pinlet",
        "iconBackgroundColor": "#4B96F3",
        "displayName": {
          "text": "Atlantic Superstore Quinpool Road",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Grocery Store",
          "languageCode": "en-US"
        },
        "delivery": true,
        "curbsidePickup": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: Closed",
            "Sunday: 8:00 AM – 10:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "grocery_store",
        "shortFormattedAddress": "6139 Quinpool Rd, Halifax",
        "reviews": [
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/reviews/ChZDSUhNMG9nS0VJQ0FnSUQ1d2E2VkNBEAE",
            "relativePublishTimeDescription": "a week ago",
            "rating": 1,
            "text": {
              "text": "What you need to bring back is proper pricing. Why are No name All beef Hotdogs $3 more then the name brand all beef hotdogs... I tell ya something needs to be done about the the Location near me in Halifax on Quinpool road. Everything there is $3-$5 more then any other Superstore in Halifax.. No one there speak English. the staff just looks at ya like you got 3 heads. They all look like they really dont want to be there. Very unprofessional Superstore location. half the products dont even have prices.. If it doesn't have a price its free in my eyes. This will probably get removed again because they know im right and they cant handle the truth",
              "languageCode": "en"
            },
            "originalText": {
              "text": "What you need to bring back is proper pricing. Why are No name All beef Hotdogs $3 more then the name brand all beef hotdogs... I tell ya something needs to be done about the the Location near me in Halifax on Quinpool road. Everything there is $3-$5 more then any other Superstore in Halifax.. No one there speak English. the staff just looks at ya like you got 3 heads. They all look like they really dont want to be there. Very unprofessional Superstore location. half the products dont even have prices.. If it doesn't have a price its free in my eyes. This will probably get removed again because they know im right and they cant handle the truth",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Jay Reid",
              "uri": "https://www.google.com/maps/contrib/110251237000359794618/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocK8Wf77Q-xaQ0XzgrFDgOWFjzOVeEN0HsP4_GlSwp_e=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-25T10:28:20Z"
          },
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/reviews/ChZDSUhNMG9nS0VJQ0FnSURwMExuZE1REAE",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 4,
            "text": {
              "text": "It's an older superstore, but convenient if you live in the area. Produce and bakery selection is good. It can be a little more limited in the aisles compared to other superstores, but still good overall",
              "languageCode": "en"
            },
            "originalText": {
              "text": "It's an older superstore, but convenient if you live in the area. Produce and bakery selection is good. It can be a little more limited in the aisles compared to other superstores, but still good overall",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Steve",
              "uri": "https://www.google.com/maps/contrib/116039988621776041211/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocL4-mSAbvZRBEAtaWmeeeT9jn6-6X9MKXSJN2IrYacjBg=s128-c0x00000000-cc-rp-mo-ba4"
            },
            "publishTime": "2023-08-14T16:05:45Z"
          },
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/reviews/ChdDSUhNMG9nS0VJQ0FnSUNKcnM3Q3JnRRAB",
            "relativePublishTimeDescription": "4 months ago",
            "rating": 5,
            "text": {
              "text": "Atlantic Supper Store is our go-to destination for essential shopping needs, and it has consistently proven to be the top choice for my family. Situated in a convenient location, the store offers a wide variety of products, including fresh and delicious food items, at competitive prices. The friendly staff further enhances our shopping experience.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Atlantic Supper Store is our go-to destination for essential shopping needs, and it has consistently proven to be the top choice for my family. Situated in a convenient location, the store offers a wide variety of products, including fresh and delicious food items, at competitive prices. The friendly staff further enhances our shopping experience.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Alex Nguyen",
              "uri": "https://www.google.com/maps/contrib/103379231949604891475/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocLKaFrCYpzQ6q4mCWerS43B77jG1u-DbflmgsxBIFpv=s128-c0x00000000-cc-rp-mo-ba2"
            },
            "publishTime": "2023-06-27T13:57:26Z"
          },
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/reviews/ChZDSUhNMG9nS0VJQ0FnSURwNTVmNU5BEAE",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 2,
            "text": {
              "text": "Prices are higher here then other super stores. The aisle's are so narrow you can barley fit around one other person shopping. I brought to the attention 6 times to staff up front that the contact solution in the pharmacy is missing prices tags, 3 months later still no price tags put up!, they rather just give out discounts then address items for sale with out prices, seems like an odd practice.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Prices are higher here then other super stores. The aisle's are so narrow you can barley fit around one other person shopping. I brought to the attention 6 times to staff up front that the contact solution in the pharmacy is missing prices tags, 3 months later still no price tags put up!, they rather just give out discounts then address items for sale with out prices, seems like an odd practice.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Robert Kenny",
              "uri": "https://www.google.com/maps/contrib/112098371678119902809/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjVN-8Q_4_mDtqRAiIpfAqsPVi1hLkw1FuYsM1djaTYE3w=s128-c0x00000000-cc-rp-mo-ba3"
            },
            "publishTime": "2023-08-30T18:26:04Z"
          },
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/reviews/ChdDSUhNMG9nS0VJQ0FnSUNwaHBiZDBRRRAB",
            "relativePublishTimeDescription": "3 months ago",
            "rating": 2,
            "text": {
              "text": "Rarely have any lamb in stock. Also saw a mouse near the deli counter; surprised me, but cute little fella. They change the store layout repeatedly making it difficult to find stuff, even as a regular customer. 1 of 2 stores within a 30-min walk from my home, which are the nearest stores, because this city is terribly designed.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Rarely have any lamb in stock. Also saw a mouse near the deli counter; surprised me, but cute little fella. They change the store layout repeatedly making it difficult to find stuff, even as a regular customer. 1 of 2 stores within a 30-min walk from my home, which are the nearest stores, because this city is terribly designed.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "sbsp13668",
              "uri": "https://www.google.com/maps/contrib/105277872265927110506/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjUoDpK_u_8LoIwHlIlCO5bjf4T98anKqb0Sx2PProyb7w=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-08-02T14:07:59Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/photos/AcJnMuG902R5tSBxejW8RjgO-VgYxUOMb7FBW-jcKKF8eZ4YSWsJzLNRadGuhKsxT64amZdu1ImkYXd8TgMjC_99ruRt6c7PgPu7yQsv1pSbiUB874jZvaztcpjLrjEWDIm3PzmzNYcm5D1RD_rleMItP86U6ra-NHM18PGh",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Paul Lenarczyk",
                "uri": "//maps.google.com/maps/contrib/107347358280885065990",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWY67M9dv09Ilnc2PeX2NZMK1c4j7gZ-qvyPmbfv87qlTBb=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/photos/AcJnMuEo3JB3kP8mp33lFFiWgvAz8YpnFEVOVMlOBTRbZ9TpkBG_9NEW_ovSxBWQUoAQdZhCHvhtH1KjOCM_OKPhJD3rv4ja3sAZYu2tP5mmgWPVGfRhIKqXVkQG7ARQqRDa2Aq2ZWEXNB26w1ma7v_HmFddEC9EOJgVCwfN",
            "widthPx": 3648,
            "heightPx": 2736,
            "authorAttributions": [
              {
                "displayName": "A Shopping Donkey (逛街的小驴)",
                "uri": "//maps.google.com/maps/contrib/100533461000600845917",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUsxmOliEg0dC8BhWMDiN4LR1uPIqu5oaftFhw85SeS4cE=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/photos/AcJnMuEWw_LvAEOqDjJMYMjJZZpIyFOrIHa7-KWEnff6R-8MJCBNPFVjtrI5MbcWSDPiP18kg3E1jEwBz4LHXbQJe2XhAxoT_7J5hYMCbBV4yBUN14ikFOaHLADrnM1ZXSeW4S5Ktxt-LPzMB8Ks4xvEazba-yqtJmqU1fHP",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Oscar Lallier (Oslal)",
                "uri": "//maps.google.com/maps/contrib/115119101434886008736",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVco0-pt96SL0c0-Mlymb8l6YNsexWFlixFHsNAM0cpa-az=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/photos/AcJnMuFEcbQrd0qDJRS4Tt1w6HItEjV82kx7J2Iow_GE434Uv8YXck6f4--S7xV6n70JAHjdYZF5Pp1C_WmBf1Kk7GfvrHQOEYAbRS0uHbglyrbqqyOtoLlD0b35DK_t7ysvRQi4Ycf-1P6HWhCoeb4iyKci246QdrTgqLu0",
            "widthPx": 5216,
            "heightPx": 2934,
            "authorAttributions": [
              {
                "displayName": "Don MacKenzie",
                "uri": "//maps.google.com/maps/contrib/100727355779560675349",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVVb06nujoBkvhtV4CVEe1qEuHN1TjOvDeB09m91ral7Pgu=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/photos/AcJnMuF64Og-eGPlVAeX5dGJkWeRHzLrXqX7gK8GXsHGSZP18xxYlN8XyHBO-xzZoawH18z3K2hlSSiTRz3TWuM0NV3fIeaOEXAqz_i-Ie_Kyp5mkCW3rrgnFaZQkkEVfWxtyHdqGW3AiqGcvepe-1gNJwAVRH8prHqJIWky",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Anthony Duchesne",
                "uri": "//maps.google.com/maps/contrib/103875505909485558488",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWH81xC9Bt4bJ0fRHOqv0R06cWrhlhLZgvswjfk6Fnea4pc=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/photos/AcJnMuF8sA9BH8RwefteYy1HXs6-NQxfzMn5nOu-zCRj8_HQar3zy5_ehN_EppOfFahRZcUeo1hRNS0jlzbMd1_VHqg6rk22XZCCo_yBszqzV08_4IhgBDsvM1F9C1NfaAv4-vpkbNaN718BZMNl9ap3wHqZX7_VVeHKILYb",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Oscar Lallier (Oslal)",
                "uri": "//maps.google.com/maps/contrib/115119101434886008736",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVco0-pt96SL0c0-Mlymb8l6YNsexWFlixFHsNAM0cpa-az=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/photos/AcJnMuGLP7v5lVdjCZc8_dsR134Og4tESNAOBUunaXLQRkLaVz4PD1gTOeMXe-EqIzBQgPCspH1Hm-JH2Cc3HUTN4cBcjt9-OhwvhZvnfA1SbUO34f0j7oDISvxC_d_dzCP95YsLt4cUJ40Ya2-chDXhaRxjaKSzZN7e_JSy",
            "widthPx": 1080,
            "heightPx": 1920,
            "authorAttributions": [
              {
                "displayName": "Kevork Peltekian",
                "uri": "//maps.google.com/maps/contrib/101315560188621179425",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXq0JOnkRnih2GIOB0-6Q-_IiMhhMn0H7XaFS09cqfO3V6k=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/photos/AcJnMuEebsI2Msluoy3-CujFyuc2S0DCsUrLnYx6HtaSW-b99WT4GVXSa2xrIwS5-DmLOTi_gEJHhPsMWSpeL8sNb0a90vq-VACzMkmXuZSlCtXbD-Iwx10BdoGnLYiX6t6-Le4lrnPZE6xja1x4WQ9oz9VYkOqoHfPIHhiO",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Arjan Jianfar",
                "uri": "//maps.google.com/maps/contrib/101152237646157043225",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUuf8jfVUHEHL5vAdZ70ZCX6hKylj6JcCIm8UYkV61dk4Nu=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/photos/AcJnMuGIshFDv7jHOO04dhMAYaOc2EIcVzQ3RYxrOcnlHSx-bR6Ew0ffkuOOVEaOWNgXjKv-p4LgE4wJp_zIMXBbjmzZggKcnbHVo3Wy2_L0nBgrY3B0hIAyevgw1EpEh7N0p9G-V7AHjVCqTARn07duic0XQ9ka3_zLQPtk",
            "widthPx": 3000,
            "heightPx": 4000,
            "authorAttributions": [
              {
                "displayName": "Graham Brownlie",
                "uri": "//maps.google.com/maps/contrib/115125123266699741135",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUDIrMpkWP9w7qzD1aa_dvAnUQ6Hazf2rie_41duq3PyJ0=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJR2otAioiWksRrjNF5VEqABY/photos/AcJnMuG_-GMuNmEzlThQyva6GnBXbL8NJZzVbEjGjKztYaXlR9-Ca3NpBgJd08GWydteQzRxO5oiyq1hr-WM0HLKikGaU2dndHpv6reZd9jj2hMm-5OEtkFltcElNl5mycZUDBMtTxx9NFElTaNCGBfSiZLFX2LyjrupqCaD",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Wynneth",
                "uri": "//maps.google.com/maps/contrib/117011113340291992473",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVBaia7YncQxIRVddfBMEA5ZpYL76F6BoMxQnmM7fawnVtW=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA",
        "id": "ChIJ4f1vxTMiWksRiSZJ6VwC4xA",
        "types": [
          "pharmacy",
          "health",
          "store",
          "point_of_interest",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 429-2400",
        "internationalPhoneNumber": "+1 902-429-2400",
        "formattedAddress": "5524 Spring Garden Rd, Halifax, NS B3J 1G5, Canada",
        "addressComponents": [
          {
            "longText": "5524",
            "shortText": "5524",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Spring Garden Road",
            "shortText": "Spring Garden Rd",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "South End",
            "shortText": "South End",
            "types": [
              "neighborhood",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax",
            "shortText": "Halifax",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B3J 1G5",
            "shortText": "B3J 1G5",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRJCRF+X2",
          "compoundCode": "JCRF+X2 Halifax, NS, Canada"
        },
        "location": {
          "latitude": 44.642485,
          "longitude": -63.577445999999995
        },
        "viewport": {
          "low": {
            "latitude": 44.641103219708505,
            "longitude": -63.578919480291496
          },
          "high": {
            "latitude": 44.643801180291504,
            "longitude": -63.576221519708483
          }
        },
        "rating": 3.1,
        "googleMapsUri": "https://maps.google.com/?cid=1216818922394297993",
        "websiteUri": "https://stores.shoppersdrugmart.ca/en/store/147/?utm_source=G&utm_medium=lpm&utm_campaign=LPM_SDM",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 0,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 12:00 AM",
            "Tuesday: 8:00 AM – 12:00 AM",
            "Wednesday: 8:00 AM – 12:00 AM",
            "Thursday: 8:00 AM – 12:00 AM",
            "Friday: 8:00 AM – 12:00 AM",
            "Saturday: 8:00 AM – 12:00 AM",
            "Sunday: 8:00 AM – 12:00 AM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e5524 Spring Garden Rd\u003c/span\u003e, \u003cspan class=\"locality\"\u003eHalifax\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB3J 1G5\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 147,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/pharmacy_pinlet",
        "iconBackgroundColor": "#F88181",
        "displayName": {
          "text": "Shoppers Drug Mart",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Pharmacy",
          "languageCode": "en-US"
        },
        "delivery": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 1,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 23,
                "minute": 59,
                "truncated": true,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 3,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 4,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 5,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 6,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              },
              "close": {
                "day": 0,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 12:00 AM",
            "Tuesday: 8:00 AM – 12:00 AM",
            "Wednesday: 8:00 AM – 12:00 AM",
            "Thursday: 8:00 AM – 12:00 AM",
            "Friday: 8:00 AM – 12:00 AM",
            "Saturday: 8:00 AM – 12:00 AM",
            "Sunday: 8:00 AM – 12:00 AM"
          ]
        },
        "primaryType": "pharmacy",
        "shortFormattedAddress": "5524 Spring Garden Rd, Halifax",
        "reviews": [
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/reviews/ChdDSUhNMG9nS0VJQ0FnSURaM3RYU2hBRRAB",
            "relativePublishTimeDescription": "a month ago",
            "rating": 1,
            "text": {
              "text": "My grand daughter had major back surgery at the IWK and we stopped to fill her prescription before the long drive home.The pharmacist made her wait over 2 hours and was extremely rude and condescending. On top of that, they would not accept our health coverage and made us pay out of pocket for her prescription! Worst customer experience I’ve ever had!",
              "languageCode": "en"
            },
            "originalText": {
              "text": "My grand daughter had major back surgery at the IWK and we stopped to fill her prescription before the long drive home.The pharmacist made her wait over 2 hours and was extremely rude and condescending. On top of that, they would not accept our health coverage and made us pay out of pocket for her prescription! Worst customer experience I’ve ever had!",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Danny Ellis",
              "uri": "https://www.google.com/maps/contrib/108009884692358981605/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocLcZfWyZL9eXnhFpJuVfN4t_GXJj8KJlcaMophNwdzf=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-01T19:05:30Z"
          },
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/reviews/ChdDSUhNMG9nS0VJQ0FnSUN4dF9iZzBnRRAB",
            "relativePublishTimeDescription": "5 months ago",
            "rating": 3,
            "text": {
              "text": "A simple transfer request for a prescription from another Shoppers to this one has taken over a week so far. I’ve called twice, and once I was told they would call the other Shoppers then I was never updated on if anything actually happened. The second time I tried to call I was left on hold for over ten minutes and never even got to speak with an employee.\n\nIt’s been 4 days since I’ve been able to take my medication and this pharmacy seems unable to provide the services it advertises. I would not advise having your prescriptions managed here based on my experience.\n\nUPDATE: Changed from 1 to 3 stars. After 12 days of no contact from this location aside from calling them once last week and once today, my prescription apparently has been ready for a few days, although I wasn’t notified in any way, and on the website it still says it’s pending a transfer. The lady on the phone today was much more helpful than anyone else I’ve spoken to at this location. Given the fact that EVENTUALLY it worked out I decided to up the review. I would not recommend this location for time sensitive prescriptions though. I was out of meds for 8 days and it wasn’t very pleasant.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "A simple transfer request for a prescription from another Shoppers to this one has taken over a week so far. I’ve called twice, and once I was told they would call the other Shoppers then I was never updated on if anything actually happened. The second time I tried to call I was left on hold for over ten minutes and never even got to speak with an employee.\n\nIt’s been 4 days since I’ve been able to take my medication and this pharmacy seems unable to provide the services it advertises. I would not advise having your prescriptions managed here based on my experience.\n\nUPDATE: Changed from 1 to 3 stars. After 12 days of no contact from this location aside from calling them once last week and once today, my prescription apparently has been ready for a few days, although I wasn’t notified in any way, and on the website it still says it’s pending a transfer. The lady on the phone today was much more helpful than anyone else I’ve spoken to at this location. Given the fact that EVENTUALLY it worked out I decided to up the review. I would not recommend this location for time sensitive prescriptions though. I was out of meds for 8 days and it wasn’t very pleasant.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Michael Taylor",
              "uri": "https://www.google.com/maps/contrib/115725343622035998303/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjWEB-SoG8kCwo39QiqAAFaILLkk0CdN8_Cw8Dgd5z3ScIY=s128-c0x00000000-cc-rp-mo-ba2"
            },
            "publishTime": "2023-06-01T17:24:50Z"
          },
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/reviews/ChZDSUhNMG9nS0VJQ0FnSUM1cnAzZkZnEAE",
            "relativePublishTimeDescription": "3 weeks ago",
            "rating": 1,
            "text": {
              "text": "Racist staff\nI came to the store to get an item because their website said they had 7 in store. Couldn’t find it so I walked up to a sales associate to ask about it. She said she they had some come in yesterday and it should be there. I told her it wasn’t and she didn’t even offer to walk to the shelf with me and confirm this. She redirected me upstairs, saying it “might” be there instead. I go upstairs and it wasn’t. I let her know and she just says there’s nothing she can do. I’m sure they have a stock room or inventory somewhere where she could check but she didn’t even bother. Meanwhile, she was previously giving a white couple wholehearted customer service before I walked up to her. Walking them around the store and answering their questions. When it came to me she wouldn’t even leave where she was to assist me or at least confirm they didn’t have it in store. Very disappointing",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Racist staff\nI came to the store to get an item because their website said they had 7 in store. Couldn’t find it so I walked up to a sales associate to ask about it. She said she they had some come in yesterday and it should be there. I told her it wasn’t and she didn’t even offer to walk to the shelf with me and confirm this. She redirected me upstairs, saying it “might” be there instead. I go upstairs and it wasn’t. I let her know and she just says there’s nothing she can do. I’m sure they have a stock room or inventory somewhere where she could check but she didn’t even bother. Meanwhile, she was previously giving a white couple wholehearted customer service before I walked up to her. Walking them around the store and answering their questions. When it came to me she wouldn’t even leave where she was to assist me or at least confirm they didn’t have it in store. Very disappointing",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Joyce Allagoa",
              "uri": "https://www.google.com/maps/contrib/102758803739248835224/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjWsxvXqOwVwTitKLtzp4aXZgsoATNASuqFdP_duu0zR7dg=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-13T15:17:47Z"
          },
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/reviews/ChZDSUhNMG9nS0VJQ0FnSURaOVlyVllnEAE",
            "relativePublishTimeDescription": "a month ago",
            "rating": 1,
            "text": {
              "text": "THE PHARMACY HERE IS THE ABSOLUTE WORST!!!! the customer service every single time i go in which is monthly, is awful. they completely ignore you, i’ve stood there waiting to fill a prescription for 20 mins while there’s five of them back there refusing to make any eye contact with you. dropping your receipts down on the counter like it’s icky garbage rather then handing it to you. I JUST filled my prescription tonight, get home and count my pills…they shorted me five pills!! this is my mental health we’re talking about. absolutely disgusting. have been sitting on the phone on hold for 18 minutes!!! (no one’s even picked up yet they immediately put me on hold). this is the worst pharmacy i’ve ever been to and am seriously considering switching. do not go here!!! go across the street to lawtons. customer service is ten times better than this place.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "THE PHARMACY HERE IS THE ABSOLUTE WORST!!!! the customer service every single time i go in which is monthly, is awful. they completely ignore you, i’ve stood there waiting to fill a prescription for 20 mins while there’s five of them back there refusing to make any eye contact with you. dropping your receipts down on the counter like it’s icky garbage rather then handing it to you. I JUST filled my prescription tonight, get home and count my pills…they shorted me five pills!! this is my mental health we’re talking about. absolutely disgusting. have been sitting on the phone on hold for 18 minutes!!! (no one’s even picked up yet they immediately put me on hold). this is the worst pharmacy i’ve ever been to and am seriously considering switching. do not go here!!! go across the street to lawtons. customer service is ten times better than this place.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "meg",
              "uri": "https://www.google.com/maps/contrib/115270541971741625560/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjVRxSbjKft0plc222GQr8T0RW8ugyOoaqhK02-aXAZiSBQ=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-05T22:43:02Z"
          },
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/reviews/ChdDSUhNMG9nS0VJQ0FnSURwNWUtbXd3RRAB",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 2,
            "text": {
              "text": "8-12 hours on average to get a prescription filled so plan for that. I would go elsewhere for something like an epipen! The young woman I voiced my displeasure to just rolled her eyes (was not the pharmacist he was quite pleasant) Most of the other staff are quite nice too! Took this happening quite a few times until I was annoyed enough to leave my first google review.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "8-12 hours on average to get a prescription filled so plan for that. I would go elsewhere for something like an epipen! The young woman I voiced my displeasure to just rolled her eyes (was not the pharmacist he was quite pleasant) Most of the other staff are quite nice too! Took this happening quite a few times until I was annoyed enough to leave my first google review.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "andrew Andrew",
              "uri": "https://www.google.com/maps/contrib/102036286449146668519/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocIA6N_HHaPAvF6SNHL3Z8fQRUxk1o8nk2NWefn3KRA1=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-08-25T23:28:15Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/photos/AcJnMuHW7JvLb1TQaVvI--ijL9YqUxOoCSOU3bw7QxIIPuasM01HqsXzlUYXi3B0ZDG2lKMaRNsw8yBH8ES0OUr4YrExas1cZQbHDH0_B0lTlUC21TlT78pY2PmhC-0Phx_HhxFO8J-MH2lWa4wuhbheCqJTDyytSr8cDN9L",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "alex leprovost",
                "uri": "//maps.google.com/maps/contrib/107791421500216231103",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWuXq50AF1wQ9s9fwKqATK4JfBE2VhzrEt6TDknGF4ElKw=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/photos/AcJnMuFlOQsm0R6FUhfDX1qnUSoO1puOEw_ThPpJ83mGYJfHGeOyCd1RqWfeMbLI-Iz_ewNNSxTTnDTKjJpP4qqyFeAqfwXTsTfmZt2Pgfbfc2_RDj7cB-gEAFabHljDKX20OBgiMXdgPbitTTKYR75R7eBABXLPGBl0-O3e",
            "widthPx": 2448,
            "heightPx": 3264,
            "authorAttributions": [
              {
                "displayName": "John Hayne",
                "uri": "//maps.google.com/maps/contrib/107762529086617450118",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWPvGMsGxjbWhaD-b_a3XFcAZDHOoEk9Kbot9QplaMWef6j=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/photos/AcJnMuFSVZTXgL0d8PAVZ7d-4HxCZ-NnUM7-dedR-8uBOx3lcKi56cEGcIYv5GOOb2exC1UU5VYEyLwSdtSKfkfmC7STUAG0aEdYH0X1-xrbaEScG_wRKgFGpyf5MmdMEoWRzlAqW5CZh1MQXrWzmqoGNU3MCdvlMZ6tutFr",
            "widthPx": 4032,
            "heightPx": 1960,
            "authorAttributions": [
              {
                "displayName": "Graham Brownlie",
                "uri": "//maps.google.com/maps/contrib/115125123266699741135",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUDIrMpkWP9w7qzD1aa_dvAnUQ6Hazf2rie_41duq3PyJ0=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/photos/AcJnMuH5pSK3s8_EEh-xXTGE9LtbjF0YUzb_rnF7BKYZ1xSFAizIw-Mk4DRc-6yiOzjEi5Opg29lKgtt3bi8bcrm2A3B4b5hBklDNqldTzbpcDfkietXBzgg00gfEtIGmXH5mULqaJzQzbM_B-oSki8HuM-jbc0FdWsd3Ln4",
            "widthPx": 4288,
            "heightPx": 2848,
            "authorAttributions": [
              {
                "displayName": "Ron Dutton",
                "uri": "//maps.google.com/maps/contrib/113664309233820834071",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocL0jPCdtWOZqkC4tYGnrm5ilFa-SvmUhwkYzKWp_yW2=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/photos/AcJnMuFh8gebWFXl93EDYKUmqxgTxE62TxBB-axI8jSXDbkAzmJkkLeEb8eEPfHF9nU9MzrupGSbrY_ONnDb4FnulgkJfyT4gByhVbGBIvtIi-wyrzymfOyHZq-ZWXVCswJ4AZQ1jHg29V3ubkg-uPiPjPssbUFiQBs76o4X",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Prashanth Bala",
                "uri": "//maps.google.com/maps/contrib/107336822317980909811",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjW3vrXr1S2Ibz15wQiqWT7ReKU8dugYus4qt7v7gNcepvug=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/photos/AcJnMuEe51Py6m8UrdY6c13LxxMH8H-pf6QR8PmnofnOoCUfv945cgHIZfVWLA3zf9OLh_XBKF2SQCyRZOOR1GWxDOOd9a9ABiDVqO3BxGvUZaibQNFqvsax6syQCAwsIYtK9Ne1r2bwnUx_3rRVmt-r1GMVL0y0jomLQaUm",
            "widthPx": 1960,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Graham Brownlie",
                "uri": "//maps.google.com/maps/contrib/115125123266699741135",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUDIrMpkWP9w7qzD1aa_dvAnUQ6Hazf2rie_41duq3PyJ0=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/photos/AcJnMuGSL4Bj16jXmA1p2QEvKk4LEjevWdOsBTR6G0oykSP2D-aTSMxX_n07EQH2Lr4s0FFEK928k29isnnByuoDgX2nIGP1OIXqzVuld7l14kE9Ay5-aJSXwOIRfe8GDuQBhd1SL-mzbRsdNFEqA7zreQex1-sljFg6NENj",
            "widthPx": 1960,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Graham Brownlie",
                "uri": "//maps.google.com/maps/contrib/115125123266699741135",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUDIrMpkWP9w7qzD1aa_dvAnUQ6Hazf2rie_41duq3PyJ0=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/photos/AcJnMuEGaE_bs3Tts2NbewCRahZIMrDizURQybg5IPX8HpkYaSa9cAbhvLT8ADlukepz3gq-iEcfi7gel7ENrdq01UaqO2f539RXKR6K6fH5YMugGXQF3RmKwjtXrCNsfnTe0y_-DX1o4z7yVt44BJozwveAjHwlRRaJ5alQ",
            "widthPx": 2448,
            "heightPx": 3264,
            "authorAttributions": [
              {
                "displayName": "Kim Schlaht",
                "uri": "//maps.google.com/maps/contrib/107464599793818784246",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVV9i6FkVDwj757nfpCXyTYqj9FS1GvQmBjIE_LmBuTWa-3=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/photos/AcJnMuFoZx3bCOxjXxHpLBByCLFgudn--WeCc_5WxB4rpkvskB5NtethTYcNm0Hs-t_0-lY7utVlSzjm_bKUaL9DlDmbQbN3Bmgm388-eCBgVKEdq4ryFSyeBkpULuTDTecYbmWklxXUH2ad9SrrG4kjNl1E2asDTo-HfXHf",
            "widthPx": 4032,
            "heightPx": 1960,
            "authorAttributions": [
              {
                "displayName": "Graham Brownlie",
                "uri": "//maps.google.com/maps/contrib/115125123266699741135",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUDIrMpkWP9w7qzD1aa_dvAnUQ6Hazf2rie_41duq3PyJ0=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ4f1vxTMiWksRiSZJ6VwC4xA/photos/AcJnMuGsozhjiyfM2uwx9J5aHuEbwdI1f8FV9KPYKkrxQsuwgUwS-Q_X-7rqpZLpG9i0wVWkO_BHzPTY54AtqfaIPMzqGiiCmmJHSlpcw9PnezTlP9OFH8vytKTMuNhJa2xpH_QULvIf1pPGfR3NSqlyIAjSawya3NLncgcg",
            "widthPx": 1791,
            "heightPx": 1424,
            "authorAttributions": [
              {
                "displayName": "Rebecca Faria",
                "uri": "//maps.google.com/maps/contrib/101827512239416877937",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUMqDueKfMo-naBrgwcFyNWTdFW2AnWeMO3P6UboRG1Og=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc",
        "id": "ChIJcxofrwckWksRtSE5TZ8aqTc",
        "types": [
          "grocery_store",
          "pharmacy",
          "bakery",
          "health",
          "store",
          "point_of_interest",
          "food",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 463-4619",
        "internationalPhoneNumber": "+1 902-463-4619",
        "formattedAddress": "9 Braemar Dr, Dartmouth, NS B2Y 3H6, Canada",
        "addressComponents": [
          {
            "longText": "9",
            "shortText": "9",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Braemar Drive",
            "shortText": "Braemar Dr",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Grahams Corner",
            "shortText": "Grahams Corner",
            "types": [
              "neighborhood",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Dartmouth",
            "shortText": "Dartmouth",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B2Y 3H6",
            "shortText": "B2Y 3H6",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRMFJ2+99",
          "compoundCode": "MFJ2+99 Dartmouth, NS, Canada"
        },
        "location": {
          "latitude": 44.6809584,
          "longitude": -63.5490128
        },
        "viewport": {
          "low": {
            "latitude": 44.6793605697085,
            "longitude": -63.550385730291509
          },
          "high": {
            "latitude": 44.6820585302915,
            "longitude": -63.5476877697085
          }
        },
        "rating": 4.1,
        "googleMapsUri": "https://maps.google.com/?cid=4010766214647849397",
        "websiteUri": "https://www.atlanticsuperstore.ca/store-locator/details/0380?utm_source=G&utm_medium=LPM&utm_campaign=Loblaws",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 20,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 22,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: 7:00 AM – 10:00 PM",
            "Sunday: 8:00 AM – 8:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e9 Braemar Dr\u003c/span\u003e, \u003cspan class=\"locality\"\u003eDartmouth\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB2Y 3H6\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 1250,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/shoppingcart_pinlet",
        "iconBackgroundColor": "#4B96F3",
        "displayName": {
          "text": "Atlantic Superstore Braemar Drive",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Grocery Store",
          "languageCode": "en-US"
        },
        "delivery": true,
        "curbsidePickup": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 20,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: Closed",
            "Sunday: 8:00 AM – 8:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "grocery_store",
        "shortFormattedAddress": "9 Braemar Dr, Dartmouth",
        "reviews": [
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/reviews/ChZDSUhNMG9nS0VJQ0FnSURSeTdfbEdnEAE",
            "relativePublishTimeDescription": "6 months ago",
            "rating": 5,
            "text": {
              "text": "Really good variety of all you need at home. Fresh fruits,  food and meats. Separate shop for alcohol attached. Staff very nice and store very clean.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Really good variety of all you need at home. Fresh fruits,  food and meats. Separate shop for alcohol attached. Staff very nice and store very clean.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Alexander Michalew",
              "uri": "https://www.google.com/maps/contrib/100541333732764343969/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjVJXLENZIu_yOXMizXb6YtYCb39DYP1bWywxK03HYSm97gW=s128-c0x00000000-cc-rp-mo-ba6"
            },
            "publishTime": "2023-05-03T22:19:44Z"
          },
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/reviews/ChdDSUhNMG9nS0VJQ0FnSURaM1lHdWpRRRAB",
            "relativePublishTimeDescription": "a month ago",
            "rating": 4,
            "text": {
              "text": "The staff are amazing, good selection as well. Just not a fan of the newer managment. Hate the new corals, theft is up due to self serve so that is why they did it. Maybe offer your staff better pay and better hours then you could attract more employees and cut back on self serve. Not like you can't afford it.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "The staff are amazing, good selection as well. Just not a fan of the newer managment. Hate the new corals, theft is up due to self serve so that is why they did it. Maybe offer your staff better pay and better hours then you could attract more employees and cut back on self serve. Not like you can't afford it.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Paul Feltrin",
              "uri": "https://www.google.com/maps/contrib/111829104913774670687/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocI8IrYR-NPgWwJSkMvKUpcDjF2vn849WzqpLv2HpysK=s128-c0x00000000-cc-rp-mo-ba4"
            },
            "publishTime": "2023-10-06T22:37:01Z"
          },
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/reviews/ChZDSUhNMG9nS0VJQ0FnSUR4M05qMU5BEAE",
            "relativePublishTimeDescription": "5 months ago",
            "rating": 1,
            "text": {
              "text": "Honestly been in line to pay for 20 minutes..\n\nClosed cashes.. closed express self checkout..\n\nUnless you shop first thing or just as they are closing its never in and out..\n\nI think I'm done here.. my time is more valuable then their supposedly best prices while they rake in billions in profit since the beginning of covid\n\nAll while making me stand and do their job for them\n\nI'll take my 10 000 in groceries a year somewhere else and you should too",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Honestly been in line to pay for 20 minutes..\n\nClosed cashes.. closed express self checkout..\n\nUnless you shop first thing or just as they are closing its never in and out..\n\nI think I'm done here.. my time is more valuable then their supposedly best prices while they rake in billions in profit since the beginning of covid\n\nAll while making me stand and do their job for them\n\nI'll take my 10 000 in groceries a year somewhere else and you should too",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "JASON MORRIS",
              "uri": "https://www.google.com/maps/contrib/118127426734141626529/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocKQJJzhzsZGFazMx5DZTK3G_kWu841ySxe_YuXlVIj1=s128-c0x00000000-cc-rp-mo-ba3"
            },
            "publishTime": "2023-06-03T20:52:45Z"
          },
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/reviews/ChdDSUhNMG9nS0VJQ0FnSURadnN2d3FnRRAB",
            "relativePublishTimeDescription": "a month ago",
            "rating": 2,
            "text": {
              "text": "We actually left without buying anything from the bakery section because the person working the bakery had such HORRIBLE hygiene that the smell made us gag when she came around to stock bread before heading back into the bakery. Please consider how off putting it would be to buy FOOD made by someone who cares that little about cleanliness. Perhaps personal hygiene should be something taken more seriously in the future because the store WILL lose sales because of this.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "We actually left without buying anything from the bakery section because the person working the bakery had such HORRIBLE hygiene that the smell made us gag when she came around to stock bread before heading back into the bakery. Please consider how off putting it would be to buy FOOD made by someone who cares that little about cleanliness. Perhaps personal hygiene should be something taken more seriously in the future because the store WILL lose sales because of this.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Anna Rowe",
              "uri": "https://www.google.com/maps/contrib/113925200170113596958/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjUr3UgBmAw3dNOZg1WokejBpAP3osD9wtOveilUCzJCsw=s128-c0x00000000-cc-rp-mo-ba3"
            },
            "publishTime": "2023-10-02T00:56:15Z"
          },
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/reviews/ChZDSUhNMG9nS0VJQ0FnSUNKcVluS1B3EAE",
            "relativePublishTimeDescription": "4 months ago",
            "rating": 5,
            "text": {
              "text": "The service here is outstanding. My girlfriend lost her wallet here and it was returned safely to customer service and retrieved in one piece. We did not catch the name of the lady who helped us but wanted to make sure we left a positive review.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "The service here is outstanding. My girlfriend lost her wallet here and it was returned safely to customer service and retrieved in one piece. We did not catch the name of the lady who helped us but wanted to make sure we left a positive review.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Scott Moreau",
              "uri": "https://www.google.com/maps/contrib/106640539364959797877/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjXEvC0KjzmtP0bBKPHm641UurqXyIyLbACBqcL_gE-QFw=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-06-30T06:10:44Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/photos/AcJnMuGBqqlCxpyi-UBKh77kGxAcjtMJ8uQMrpvGciIYt-d6qWOZXt9m5_N4v1pKXwz2izzfu2v48x4gEyNgl-er1eBiPAkVFOGakByLMusgQDb54MFCeO4brupEq7rAzgZuZATjagE_Q91BtL_wEmPmlAaClN6EZvajehTR",
            "widthPx": 4608,
            "heightPx": 2592,
            "authorAttributions": [
              {
                "displayName": "Andy F",
                "uri": "//maps.google.com/maps/contrib/114624596596766808206",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXRrSbw8mGGc7wt20cUoXOwT9S-jhy0wN5spfUTrv2CbmEi=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/photos/AcJnMuH2o9ne9sU0cptP4pm2tEsHjiulLSeGlLn1stb5IF0rVNoETqcJuZh92y7zx2iCmfPY3i1LVxGXiDNGvFlUNiy9ijV3f2ECKhv6WMn1ReVsZkOuqxs2tgYWfRiDqn_tsJpg0ChjBokQLHXOHJM4CuzdessSO_plMjtC",
            "widthPx": 4608,
            "heightPx": 2592,
            "authorAttributions": [
              {
                "displayName": "Andy F",
                "uri": "//maps.google.com/maps/contrib/114624596596766808206",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXRrSbw8mGGc7wt20cUoXOwT9S-jhy0wN5spfUTrv2CbmEi=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/photos/AcJnMuFPgjDmvRP8RQq-j6_Vp-K9WeSAKn3NW7GmCttR8ifBMXtmV9dYMVfp1DQABBop4X0MJzEMRYWASNkHOsdFJni6T4DruGCoBWHFWTCEFWTO0fTbmjtmfQbDSth1rYaZwNQ3j_jJmNL0nyGTuWpiS42MW1kr2emUf-SY",
            "widthPx": 4032,
            "heightPx": 1960,
            "authorAttributions": [
              {
                "displayName": "David McDougall",
                "uri": "//maps.google.com/maps/contrib/104542781238889448685",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUaoY7D87g83ezDaIqjaJnRXfmt5e3eFsuYGHVxOC5Zhjk=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/photos/AcJnMuH2a_h30xVndKGbICEgyA8LkB8R1sZ9t9v5gHBSR4xyvNPWoH1z1ZaXD4u5LTrUeMsNNvYUHNvzHXaEdvCqj5Qmbg933z7lYEgFzLdtQG1y8_lJyKMPhwMPeToaJ5ce4IRWruvKYwCn01idj7YmNTZ-iEkc9OnitCDx",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Thiago Andrade",
                "uri": "//maps.google.com/maps/contrib/100247182080374805499",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVolPbutGoGQV4WJ8A8EITJagmhEFHlNa1rdvU_yEXLheE=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/photos/AcJnMuFZoTwwDouSVqqNu8THBF8tdZADgatwpxZX34iw5asxfMytxADEV3sv-xWkPQfRynzKmPw9SfOqPjKgH_Cxfxo6mLlfJ5FcgXkhbG1JJhPODk1H__LA2jK2NRw9zwsy5LpXMs_aMGgYkNwf2463uJ3ePUdAw2Bm0r_L",
            "widthPx": 4032,
            "heightPx": 1960,
            "authorAttributions": [
              {
                "displayName": "David McDougall",
                "uri": "//maps.google.com/maps/contrib/104542781238889448685",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUaoY7D87g83ezDaIqjaJnRXfmt5e3eFsuYGHVxOC5Zhjk=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/photos/AcJnMuF9mzYz8moEMCdBsvbJoZoQBcwhEmWO1hzPShpCKnowYBM5rKYpsMfXg5q4S_kjQ4Haaq9BxDRPXQbcESjK8QosGkFfN7yMTkom0uyw0XL2L6J453YkXaKBZadWAVh_2vedCjdG7hPY2qPpD0Wk-UKykgxoVRs1qcOB",
            "widthPx": 3000,
            "heightPx": 4000,
            "authorAttributions": [
              {
                "displayName": "Hassan Elminyawi",
                "uri": "//maps.google.com/maps/contrib/114265129097357778399",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjU5ZB8UEmU9wMznDGuKhYyz6I4RUGwTOPC87F9IgmESn6Kv=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/photos/AcJnMuGjFEFujc0xihcDW8i7OMyvn8xzehn5WvIxwEEIh6mhQZENvGIdCkUzhVSa0Jjv1UO9pg-WnD-XO8jTlUTyBLrI5-w3bWO_ihItMUenpq1p6V8oSQ3v6trLXAZrvd4TWsIQsHuh3jo_l6VSXfDDUonSJuOPKYyE7IKf",
            "widthPx": 4032,
            "heightPx": 1960,
            "authorAttributions": [
              {
                "displayName": "David McDougall",
                "uri": "//maps.google.com/maps/contrib/104542781238889448685",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUaoY7D87g83ezDaIqjaJnRXfmt5e3eFsuYGHVxOC5Zhjk=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/photos/AcJnMuFp1BxlBUNhR3RGmW8MOvKNsmnAL5Gi03oZey8ejgwPM4gBLseIgcvIqcq2Fxeu_MuPGpTyDBj7AKRaTEefqVVtdEeYjHzdwbb2H-jIV04hf7BfjR8Fks9t8PlKu7daZ4yTh5cDn71BziFNhCFYgZfNk0yy3inPSE95",
            "widthPx": 1920,
            "heightPx": 1080,
            "authorAttributions": [
              {
                "displayName": "Paul Dark",
                "uri": "//maps.google.com/maps/contrib/114590898823737122536",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXzJAzCHMlJXBcjxDMiGwR_u-pkwpTL63bCiNeqJjbF8-Q=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/photos/AcJnMuEPsip8gcqatdEMmEkBtRi_swaDoJ3XztptmBslhvfA1NS-jJ5WRoDTdmCNR2IWrVHNtiO6ExQ14g_0LgmC9i89WgsSK3cDXuhGrgdJkA2QnA-6L22PqE0tpS52veXEBGbFp8k1qFYpyeFKjIUHORj7_hCKrO0U0F8X",
            "widthPx": 4032,
            "heightPx": 2268,
            "authorAttributions": [
              {
                "displayName": "Reza Amiri",
                "uri": "//maps.google.com/maps/contrib/110630610575437788170",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWQWRdxU5APeGuJptvjHXF1VsrbjQgdTCp1aAnXWqXzfBg=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcxofrwckWksRtSE5TZ8aqTc/photos/AcJnMuHN13ItKqbGyeRRIFZ7cBNV1lOtkoBZ_2y4RCkIHsOzJuNNDc-Vvbh5i3-Uqbv8Fv8_5_tdlgKPqgUykqVes7ewgGa-uN4rUu-fzxKiLYPNe8y10BikbfTitgIx4F98Q3ej0VbsdfB4cmgXkxVkwTi5MC5wHDfTACav",
            "widthPx": 4048,
            "heightPx": 3036,
            "authorAttributions": [
              {
                "displayName": "Michael Conrad",
                "uri": "//maps.google.com/maps/contrib/114269791813011430948",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWUrESmX05CTA3Xip2yfY5UmQRyovHag1Vm6K8vss52kgHj=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw",
        "id": "ChIJwQSlfuqIWUsRpZKdix2nlPw",
        "types": [
          "grocery_store",
          "pharmacy",
          "bakery",
          "health",
          "store",
          "point_of_interest",
          "food",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 864-2299",
        "internationalPhoneNumber": "+1 902-864-2299",
        "formattedAddress": "745 Sackville Dr, Lower Sackville, NS B4E 2R2, Canada",
        "addressComponents": [
          {
            "longText": "745",
            "shortText": "745",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Sackville Drive",
            "shortText": "Sackville Dr",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Lower Sackville",
            "shortText": "Lower Sackville",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B4E 2R2",
            "shortText": "B4E 2R2",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRQ8F5+GH",
          "compoundCode": "Q8F5+GH Lower Sackville, NS, Canada"
        },
        "location": {
          "latitude": 44.7737698,
          "longitude": -63.6911157
        },
        "viewport": {
          "low": {
            "latitude": 44.7721373697085,
            "longitude": -63.6926691302915
          },
          "high": {
            "latitude": 44.774835330291495,
            "longitude": -63.689971169708492
          }
        },
        "rating": 4.1,
        "googleMapsUri": "https://maps.google.com/?cid=18200355739449266853",
        "websiteUri": "https://www.atlanticsuperstore.ca/store-locator/details/0351?utm_source=G&utm_medium=LPM&utm_campaign=Loblaws",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 20,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 22,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: 7:00 AM – 10:00 PM",
            "Sunday: 8:00 AM – 8:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e745 Sackville Dr\u003c/span\u003e, \u003cspan class=\"locality\"\u003eLower Sackville\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB4E 2R2\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 2778,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/shoppingcart_pinlet",
        "iconBackgroundColor": "#4B96F3",
        "displayName": {
          "text": "Atlantic Superstore Sackville Drive",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Grocery Store",
          "languageCode": "en-US"
        },
        "delivery": true,
        "curbsidePickup": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 20,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: Closed",
            "Sunday: 8:00 AM – 8:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "grocery_store",
        "shortFormattedAddress": "Parking lot, 745 Sackville Dr, Lower Sackville",
        "reviews": [
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/reviews/ChZDSUhNMG9nS0VJQ0FnSUR4LWU2YUVREAE",
            "relativePublishTimeDescription": "4 months ago",
            "rating": 4,
            "text": {
              "text": "The store has a good layout and a decent selection with some easter eggs to be found 😉👍",
              "languageCode": "en"
            },
            "originalText": {
              "text": "The store has a good layout and a decent selection with some easter eggs to be found 😉👍",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "John Riga",
              "uri": "https://www.google.com/maps/contrib/100095790479726732767/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjVaZ2kPZeiSSpFI0PsXaS-DAQwOMipxjql4nSy6iSZ5dQ=s128-c0x00000000-cc-rp-mo-ba4"
            },
            "publishTime": "2023-06-11T19:18:59Z"
          },
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/reviews/ChZDSUhNMG9nS0VJQ0FnSUNwd19DVkdBEAE",
            "relativePublishTimeDescription": "3 months ago",
            "rating": 5,
            "text": {
              "text": "As a newcomer to the area, I couldn't have been more delighted to discover the Atlantic Superstore as my go-to destination for all my daily needs. From the moment I stepped inside, I was greeted with a warm and inviting ambiance that instantly made me feel like a valued customer. The store's layout is thoughtfully organized, making it incredibly easy to navigate through the aisles and locate everything I required. The vast selection of products available truly impressed me, ranging from fresh produce to household essentials and even specialty items.\n\nOne of the standout features of the Atlantic Superstore is the impeccable quality of their offerings. The produce section boasts an array of vibrant, locally sourced fruits and vegetables that not only look enticing but also taste incredibly fresh. It's evident that the store takes great pride in providing their customers with the best, and this commitment to quality extends throughout the entire store. The shelves are consistently well-stocked, ensuring that popular items are readily available and reducing the chances of disappointment during my shopping trips.\n\nWhat truly sets the Atlantic Superstore apart is the exceptional level of customer service provided by the staff. From the friendly cashiers who greet you with a smile to the knowledgeable associates who are always willing to assist, the entire team is dedicated to ensuring a positive shopping experience. Whenever I had a question or needed help finding a specific item, there was always a staff member nearby who was more than happy to guide me. This level of personalized attention makes me feel valued as a customer and reinforces my desire to return to the store time and again.\n\nFurthermore, the store's commitment to community engagement is truly commendable. I've noticed various initiatives and partnerships that demonstrate their dedication to supporting local businesses and giving back to the neighborhood. This sense of community involvement adds an extra layer of positivity to my shopping experience, knowing that my purchases contribute to the betterment of the area I now call home.\n\nThe shopping experience at the Atlantic Superstore is not only convenient and enjoyable but also made more affordable through their competitive pricing and frequent promotions. The loyalty program they offer provides additional savings, which is especially appreciated as a newcomer looking to settle into a new routine without straining the budget.\n\nIn conclusion, my experience with the Atlantic Superstore has been nothing short of exceptional. From their diverse product range to their unwavering commitment to quality, coupled with outstanding customer service and community engagement, they have succeeded in creating a shopping destination that exceeds expectations. As a newcomer, I feel fortunate to have found such a reliable and welcoming place to fulfill my daily needs. The Atlantic Superstore has undoubtedly earned my loyalty and I enthusiastically recommend it to both newcomers and longtime residents alike.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "As a newcomer to the area, I couldn't have been more delighted to discover the Atlantic Superstore as my go-to destination for all my daily needs. From the moment I stepped inside, I was greeted with a warm and inviting ambiance that instantly made me feel like a valued customer. The store's layout is thoughtfully organized, making it incredibly easy to navigate through the aisles and locate everything I required. The vast selection of products available truly impressed me, ranging from fresh produce to household essentials and even specialty items.\n\nOne of the standout features of the Atlantic Superstore is the impeccable quality of their offerings. The produce section boasts an array of vibrant, locally sourced fruits and vegetables that not only look enticing but also taste incredibly fresh. It's evident that the store takes great pride in providing their customers with the best, and this commitment to quality extends throughout the entire store. The shelves are consistently well-stocked, ensuring that popular items are readily available and reducing the chances of disappointment during my shopping trips.\n\nWhat truly sets the Atlantic Superstore apart is the exceptional level of customer service provided by the staff. From the friendly cashiers who greet you with a smile to the knowledgeable associates who are always willing to assist, the entire team is dedicated to ensuring a positive shopping experience. Whenever I had a question or needed help finding a specific item, there was always a staff member nearby who was more than happy to guide me. This level of personalized attention makes me feel valued as a customer and reinforces my desire to return to the store time and again.\n\nFurthermore, the store's commitment to community engagement is truly commendable. I've noticed various initiatives and partnerships that demonstrate their dedication to supporting local businesses and giving back to the neighborhood. This sense of community involvement adds an extra layer of positivity to my shopping experience, knowing that my purchases contribute to the betterment of the area I now call home.\n\nThe shopping experience at the Atlantic Superstore is not only convenient and enjoyable but also made more affordable through their competitive pricing and frequent promotions. The loyalty program they offer provides additional savings, which is especially appreciated as a newcomer looking to settle into a new routine without straining the budget.\n\nIn conclusion, my experience with the Atlantic Superstore has been nothing short of exceptional. From their diverse product range to their unwavering commitment to quality, coupled with outstanding customer service and community engagement, they have succeeded in creating a shopping destination that exceeds expectations. As a newcomer, I feel fortunate to have found such a reliable and welcoming place to fulfill my daily needs. The Atlantic Superstore has undoubtedly earned my loyalty and I enthusiastically recommend it to both newcomers and longtime residents alike.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Nasif Shah",
              "uri": "https://www.google.com/maps/contrib/111471160304610587753/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjUVYrDwwZgKbfU3x2akJbFHOMo7HcC-JZRxTVuQwUtRq7Q=s128-c0x00000000-cc-rp-mo-ba3"
            },
            "publishTime": "2023-08-09T09:32:12Z"
          },
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/reviews/ChdDSUhNMG9nS0VJQ0FnSUM1OHZmR3lnRRAB",
            "relativePublishTimeDescription": "3 weeks ago",
            "rating": 1,
            "text": {
              "text": "Anti elderly gauntlet you gotta run, to '''prevent theft'''. Enjoy running the entire length of the store and back at least twice if you wan a get anything. Absolutely refuse to shop here ever again until they stop harassing the elderly and disabled by forcing them to run a maze for the employees entertainment.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Anti elderly gauntlet you gotta run, to '''prevent theft'''. Enjoy running the entire length of the store and back at least twice if you wan a get anything. Absolutely refuse to shop here ever again until they stop harassing the elderly and disabled by forcing them to run a maze for the employees entertainment.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Akiyusa",
              "uri": "https://www.google.com/maps/contrib/114537323468179803892/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjX4KX70cT-PiVyZzaSkQyXu8hRobUlwlD9afjsO8YNRNl0=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-12T12:20:52Z"
          },
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/reviews/ChZDSUhNMG9nS0VJQ0FnSUNabG9EQkhnEAE",
            "relativePublishTimeDescription": "a month ago",
            "rating": 5,
            "text": {
              "text": "This is a huge superstore.\nSo naturally it had everything I needed! Except keurig coffee pods for the only brand I use.\nIt was clean and had self check out. I was otherwise happy with this grocery trip.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "This is a huge superstore.\nSo naturally it had everything I needed! Except keurig coffee pods for the only brand I use.\nIt was clean and had self check out. I was otherwise happy with this grocery trip.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Vikki Pink",
              "uri": "https://www.google.com/maps/contrib/118341691438562034492/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocJ3xcAgbth7qSxm6-YxPvAxZ7P4apyZX4F20sjHp9sd=s128-c0x00000000-cc-rp-mo-ba5"
            },
            "publishTime": "2023-09-09T20:42:26Z"
          },
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/reviews/ChZDSUhNMG9nS0VJQ0FnSURwa29uYUJBEAE",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 1,
            "text": {
              "text": "They sell frozen desserts that have previously been defrosted for whatever reason. Sometimes the Ace Bakery baguettes taste like they were swapped with their own baguettes. Also I no longer buy raw beef and chicken here as it was not fresh from previous purchases. Self serve checkouts are often too loud.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "They sell frozen desserts that have previously been defrosted for whatever reason. Sometimes the Ace Bakery baguettes taste like they were swapped with their own baguettes. Also I no longer buy raw beef and chicken here as it was not fresh from previous purchases. Self serve checkouts are often too loud.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Artur",
              "uri": "https://www.google.com/maps/contrib/103163487298480940375/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocLLJkoEovQcTEQovx_FKqrq1wkbCO2r-EBH73UA6b7D=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-08-19T02:21:30Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/photos/AcJnMuErAEl-_da4lA7IwtbwwJs5VTM9WhWg_crnt6BvFo-sjfJeSyKcn7Fhe8kfK7ERdXEsvKwJwPOPYfI5kA0Te2RxyMEqhkAXD280DWwVh546jsUoud5jhwHvSQ7K2tjD9nweqnlEMDbfmCIymsvEskp-dCHNVe__juC0",
            "widthPx": 5312,
            "heightPx": 2988,
            "authorAttributions": [
              {
                "displayName": "Don Lucek",
                "uri": "//maps.google.com/maps/contrib/112027812935400488473",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocIs44u_y5uARcTR2cWqLsCYDNuPmN8Fpidpm9mwzvK3=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/photos/AcJnMuHLto_nos2OehzIjMz7dn2sx7AAT2l0ymt4OGstojAP4R_b59SL4gYhO7LYvNXU3pWGr1svd8ASto3buVDBW-pbEd21G_jaVlkdWUBz1oooVUtfFIHk3ZCQF9rOpA0vAObM51zThtYSNLg3KvAbjTXZ9WXmsCkHaGQc",
            "widthPx": 1080,
            "heightPx": 1920,
            "authorAttributions": [
              {
                "displayName": "Stephen Grant",
                "uri": "//maps.google.com/maps/contrib/115088445665298471149",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWVQxw4EtHi5U91yD6gBLr32v9FQcJ3P2oHu7BmOL4zqoE=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/photos/AcJnMuGDsyfL4EvdSX2iV0g7dLWxcweMDA1_UatJLm_aLNfJC24gmBs7FNvJa47RwnV4s31VFq-2EVSXWJXQb5h7Ehs70lax7tAv9xMB1ygTVL-TK4MZXyyxMdCB306vj7DzCSPlevFORE3ldCbebvyFBQjyD6Dw5N7Bzhqz",
            "widthPx": 4608,
            "heightPx": 3456,
            "authorAttributions": [
              {
                "displayName": "Morley Ward",
                "uri": "//maps.google.com/maps/contrib/117346887011206248353",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocLOixV7lbSbarSUzrahibtMwav-eDk87YsRNi9Zz4Gi=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/photos/AcJnMuGnquZ_LCmvnHxHnaa53YyV_GRbQc0bZRozV8qgyH6wy2T2-LcmSNmhnIHii4nktrI5T6GL--l9KA-Evk0OrGch2pGaqul-Wjx4-ogrstSHyg1EkGLp4EwaZxyuQSdW2Dj6I0xUKLGvmRd4lBrUoFroE4_ptRLHhUc_",
            "widthPx": 3984,
            "heightPx": 2988,
            "authorAttributions": [
              {
                "displayName": "Yuri",
                "uri": "//maps.google.com/maps/contrib/112137118669231291924",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocKvh2I0_mdBPGQTTSzsWjx43m-VKfVyoSj_IsBl_uRWX0A=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/photos/AcJnMuE3YHeogqkk00QvhzfzC9J8mSZFBf_6ZWP9qpd5zopnLXMgnZP2hni3fjVqm9c3-XnFih3soBFdVQ_CfaCCDIWclvKJcmU_QU6U9SIg10GUmfCX1aeK5qPgdSd_2SDVhcUgVSaQwOlA1GPdVCLwDT7YsgmgPv7W2MGS",
            "widthPx": 4608,
            "heightPx": 3456,
            "authorAttributions": [
              {
                "displayName": "Morley Ward",
                "uri": "//maps.google.com/maps/contrib/117346887011206248353",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocLOixV7lbSbarSUzrahibtMwav-eDk87YsRNi9Zz4Gi=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/photos/AcJnMuG9NxlizCgPuEZo-YdW54g2m0yPZVeMHAzuF9b5kNZLtdfupcjOMVLcBy8-CUJ3dXFy7V4cAjEr69FpEgGe0z3ihXygr1YhVBxTMWxsWqJsf6UfJuMx6Y679HwaIXUqKbO02lCRDzQekhVw6O50ejDcpBm3RM8h-7y_",
            "widthPx": 3264,
            "heightPx": 2448,
            "authorAttributions": [
              {
                "displayName": "Morley Ward",
                "uri": "//maps.google.com/maps/contrib/117346887011206248353",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocLOixV7lbSbarSUzrahibtMwav-eDk87YsRNi9Zz4Gi=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/photos/AcJnMuH9F7GL4bwtUI10iYMSdrjQaWfo32Dt1n0wZaJ--Nxzrmu6dfU0-FlI0YwHS2oA2ylvYbXxiefRZ0mUy-GBajUjmQd9lDfE_u8B0Gh-oUX_n_UHaMyLc8s4iQjc2WdSx16sJEOjz_zfTkq4AO4NAvITONRgRMC43bUI",
            "widthPx": 4000,
            "heightPx": 2252,
            "authorAttributions": [
              {
                "displayName": "David McDougall",
                "uri": "//maps.google.com/maps/contrib/104542781238889448685",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUaoY7D87g83ezDaIqjaJnRXfmt5e3eFsuYGHVxOC5Zhjk=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/photos/AcJnMuFPzuPn3vpYegKaNCwgZLCw5NXgy2GEcdRoFAacxlm_I4uvod3g73DzMcPaHWb5pikoctogFh4PjN9rdq2AGFwjTsmIIj9qCf7lamwk6-VVak5mOWlaUb7U_r24vCMN5G7T2q9pgTp7J5c0yoey1YR986yHfSOyl0tD",
            "widthPx": 2988,
            "heightPx": 3984,
            "authorAttributions": [
              {
                "displayName": "James Doiron",
                "uri": "//maps.google.com/maps/contrib/106388960683801960274",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocIvZui3EyIm7GPJs97szABJ1_CiHd4Vp6keBbRopRiT=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/photos/AcJnMuGBRZCPYJnApDG8Iwi1LwTTnpWnLIIOrT4N9nHqYxV2XXggcaJhr4-LsayWwXxQdv1J6uK4WqLHqCHm7aAn0vWyvrLLQTrdjvUNcPG4UYBZAxwG70kLCwZywErbx5m8zTIbrpAoeJ6_w3qmEaP3L-6h47dUtwk-vP4R",
            "widthPx": 1600,
            "heightPx": 1200,
            "authorAttributions": [
              {
                "displayName": "C G",
                "uri": "//maps.google.com/maps/contrib/117121003991730617513",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWkVquRMeA7Sbx6F-1W_gq8m-4AtOzX6SEknlyxSg4SKwNA=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJwQSlfuqIWUsRpZKdix2nlPw/photos/AcJnMuGvxZpi8oVSsLTmacq_zMdViEfr59aaPz7rkqOwcaLrGP2ah1VQaoO3904lPHSCdabYZMVx6u5SxBGK3mqBU0OOjH82_A7CH4QxAaNWWXS2UuQ_joLcXcsr_AbU0zyv9zmSH3H5oFKchniZXlMIgb4G6qxlD5Tqwkce",
            "widthPx": 4000,
            "heightPx": 2252,
            "authorAttributions": [
              {
                "displayName": "David McDougall",
                "uri": "//maps.google.com/maps/contrib/104542781238889448685",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUaoY7D87g83ezDaIqjaJnRXfmt5e3eFsuYGHVxOC5Zhjk=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo",
        "id": "ChIJK6rwXYgjWksRzsb6hhVynyo",
        "types": [
          "grocery_store",
          "pharmacy",
          "bakery",
          "health",
          "store",
          "point_of_interest",
          "food",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 462-0101",
        "internationalPhoneNumber": "+1 902-462-0101",
        "formattedAddress": "650 Portland St, Dartmouth, NS B2W 2M7, Canada",
        "addressComponents": [
          {
            "longText": "650",
            "shortText": "650",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Portland Street",
            "shortText": "Portland St",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Woodlawn",
            "shortText": "Woodlawn",
            "types": [
              "sublocality_level_1",
              "sublocality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Dartmouth",
            "shortText": "Dartmouth",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B2W 2M7",
            "shortText": "B2W 2M7",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRMFCH+22",
          "compoundCode": "MFCH+22 Dartmouth, NS, Canada"
        },
        "location": {
          "latitude": 44.670072,
          "longitude": -63.522424
        },
        "viewport": {
          "low": {
            "latitude": 44.6689078697085,
            "longitude": -63.524300030291514
          },
          "high": {
            "latitude": 44.6716058302915,
            "longitude": -63.5216020697085
          }
        },
        "rating": 4.2,
        "googleMapsUri": "https://maps.google.com/?cid=3071298907674429134",
        "websiteUri": "https://www.atlanticsuperstore.ca/store-locator/details/0352?utm_source=G&utm_medium=LPM&utm_campaign=Loblaws",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 21,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 22,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: 7:00 AM – 10:00 PM",
            "Sunday: 8:00 AM – 9:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e650 Portland St\u003c/span\u003e, \u003cspan class=\"locality\"\u003eDartmouth\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB2W 2M7\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 2223,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/shoppingcart_pinlet",
        "iconBackgroundColor": "#4B96F3",
        "displayName": {
          "text": "Atlantic Superstore Portland Street",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Grocery Store",
          "languageCode": "en-US"
        },
        "delivery": true,
        "curbsidePickup": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 21,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: Closed",
            "Sunday: 8:00 AM – 9:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "grocery_store",
        "shortFormattedAddress": "650 Portland St, Dartmouth",
        "reviews": [
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/reviews/ChdDSUhNMG9nS0VJQ0FnSURGMk5QWTN3RRAB",
            "relativePublishTimeDescription": "in the last week",
            "rating": 5,
            "text": {
              "text": "They are renovating, so it's a bit sparse, but they're doing the best they can. Prepared food counters are the biggest I've seen. Staff cooking, making sushi, cutting meat. Fantastic. There is always stuff on sale. Staff is handy to help at self checkout. Post office right there. It really will be great when it's finished. Hats off to the meat dept for always having an answer and stopping to package things for me.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "They are renovating, so it's a bit sparse, but they're doing the best they can. Prepared food counters are the biggest I've seen. Staff cooking, making sushi, cutting meat. Fantastic. There is always stuff on sale. Staff is handy to help at self checkout. Post office right there. It really will be great when it's finished. Hats off to the meat dept for always having an answer and stopping to package things for me.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Robert Cordiner",
              "uri": "https://www.google.com/maps/contrib/112621246762259265633/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocL3uneGdGwGjsXf75ocaBinn7q5lJ1XiGBgJ3wgMJw8=s128-c0x00000000-cc-rp-mo-ba2"
            },
            "publishTime": "2023-11-04T19:16:43Z"
          },
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/reviews/ChZDSUhNMG9nS0VJQ0FnSUQ1Z2J2MFJREAE",
            "relativePublishTimeDescription": "a week ago",
            "rating": 5,
            "text": {
              "text": "I've been a loyal customer to Portland St. Super Store for quite some time.\n\nThe store is located in a convenient location with other popular retail outlets & restaurant services: the one-stop shop.\n\nBenefits:\nAffordable pricing; always a sale on.\nThe opportunity to collect optimum PC points.\nLarge selection of food products.\nHealthy produce & local meats.\nMultiple cashier stations & self check outs.\nAND. There is a Starbucks located inside near the main entrance. 💋",
              "languageCode": "en"
            },
            "originalText": {
              "text": "I've been a loyal customer to Portland St. Super Store for quite some time.\n\nThe store is located in a convenient location with other popular retail outlets & restaurant services: the one-stop shop.\n\nBenefits:\nAffordable pricing; always a sale on.\nThe opportunity to collect optimum PC points.\nLarge selection of food products.\nHealthy produce & local meats.\nMultiple cashier stations & self check outs.\nAND. There is a Starbucks located inside near the main entrance. 💋",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "samadlerlouis",
              "uri": "https://www.google.com/maps/contrib/115687473768310565095/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocK_73eFD86t42bAxazaNtNN6f6sqMHF84qBcc0OpOuU=s128-c0x00000000-cc-rp-mo-ba3"
            },
            "publishTime": "2023-10-25T14:34:03Z"
          },
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/reviews/ChZDSUhNMG9nS0VJQ0FnSUNGM1lyVEx3EAE",
            "relativePublishTimeDescription": "a week ago",
            "rating": 3,
            "text": {
              "text": "Be careful of produce. We bought a bag of mandarins on Saturday and this is one on the bottom the following Tuesday. Perhaps with the renovations, quality control is lagging",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Be careful of produce. We bought a bag of mandarins on Saturday and this is one on the bottom the following Tuesday. Perhaps with the renovations, quality control is lagging",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Rod Little",
              "uri": "https://www.google.com/maps/contrib/103777902237180564746/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjV9W_k-AqyW1ECOU5CoEpgG2n7yyK2wK-S2NjL23Gtv6po=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-31T15:04:49Z"
          },
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/reviews/ChdDSUhNMG9nS0VJQ0FnSUQ1dnMzLWlRRRAB",
            "relativePublishTimeDescription": "a week ago",
            "rating": 1,
            "text": {
              "text": "Staff are wearing Ask Me shirts, the stores have greeters with  offering assistance signs. Visited 3 Atlantic Super stores today, and the service team showed no interest in helping. Disappointing 😞",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Staff are wearing Ask Me shirts, the stores have greeters with  offering assistance signs. Visited 3 Atlantic Super stores today, and the service team showed no interest in helping. Disappointing 😞",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Joe McGuire",
              "uri": "https://www.google.com/maps/contrib/100161785841192853117/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjUKwbLY7W4EwBFn8I2MqOtdF4ebMG2nhmlobP51WnkGLBc=s128-c0x00000000-cc-rp-mo-ba4"
            },
            "publishTime": "2023-10-25T01:14:52Z"
          },
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/reviews/ChdDSUhNMG9nS0VJQ0FnSUNKMTdHQjdRRRAB",
            "relativePublishTimeDescription": "4 months ago",
            "rating": 1,
            "text": {
              "text": "Id give it zero stars if that were possible. Grossly understaffed. Kid running the only open checkout gave me an exaggerated shrug when I asked him to call someone to the housewares section. When i explained how to do that task he sent another customer over to tell me that the store wanted me, a disabled customer,  to walk to the other end of the store to \"customer service\" to get help with the aisle items they would have no access to seeing... so they would not be able to help at all. There were open products on most shelves... in the freezers, on shelves... everywhere. A lot of empty spaces where products should be. No benches in store anywhere and given size of store that makes it inaccessible for many.  No thanks. I left my cart in the aisle and left.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Id give it zero stars if that were possible. Grossly understaffed. Kid running the only open checkout gave me an exaggerated shrug when I asked him to call someone to the housewares section. When i explained how to do that task he sent another customer over to tell me that the store wanted me, a disabled customer,  to walk to the other end of the store to \"customer service\" to get help with the aisle items they would have no access to seeing... so they would not be able to help at all. There were open products on most shelves... in the freezers, on shelves... everywhere. A lot of empty spaces where products should be. No benches in store anywhere and given size of store that makes it inaccessible for many.  No thanks. I left my cart in the aisle and left.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Bonita Hatcher",
              "uri": "https://www.google.com/maps/contrib/110918129937987271492/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocI5ZtCqzUyzQYscUmbjyRCcQpQRO8ZyB_vm7f-dok5H=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-07-06T21:22:23Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/photos/AcJnMuEtU3QQGbUp0rT9seavHIaz030dKe8TPO1tBQeHP3u4e3SVlsx-RWZXHzvho16cCOt74274wPKIELzOkwA-jNci0SibniCEobEev-zPWyfvGkXbp9P_ZqazWjMoHtOc0B3nqqk3gA8wYget6AmvRLo85gQJMWy6VFpY",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Mandeep Singh",
                "uri": "//maps.google.com/maps/contrib/104831188828084657498",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVOAg_X7YtYygjBfwSaJx-Y1lbAiXw2N1y_yGqAJ0UK4yQ=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/photos/AcJnMuFVAzxmsFggD0zHCdd55ilB7gINUoAMrMrwzt_cn8-lheJe529c-4IOVJxInwACPxPSJgLZxt90vgbAAEL9or_EQV38nplcaIw2YL2zk8LdZcBGMMQnnHYshGaGWc1blinwKsLO8uzNxpWYsquk3v_P7ilWazg87QGd",
            "widthPx": 3024,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Hugues Mackay",
                "uri": "//maps.google.com/maps/contrib/115766003032856991516",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVIUzxTKaC_wUBnnBAkoAC7Dypfk753Z2UOuzGbyruA3TtW=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/photos/AcJnMuEgQ-iaA3gnXR_HHostInTBnXcFqYUddg4Ahg9ImnfDIhTRic9SChoXUNkMyqNRegLlGLLWPydCNroQN4T8YCPC7Q9JrjufQ5UKBi5nCOwynrwhVNDt0xghe4NjZ5jc3y08BJqyrnrZPwYshQPYikLfomv7aCm0kjAo",
            "widthPx": 4032,
            "heightPx": 2268,
            "authorAttributions": [
              {
                "displayName": "David McDougall",
                "uri": "//maps.google.com/maps/contrib/104542781238889448685",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUaoY7D87g83ezDaIqjaJnRXfmt5e3eFsuYGHVxOC5Zhjk=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/photos/AcJnMuFB6jcBH_INYQfnWmcTojV7RMkoAs4BN2UABQYhSz-CY4qEvkXw7W6T-7pV2KWRqWDQDKymw2XDoTu86D2ltaT5qQLU3ehSS2fcTwt-FfcoAUOcakK8SrEi1YBth2kfS558ExYjZMtiDTQdvwqSgr-2jv4TIYkxzDsc",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Jesse Debly",
                "uri": "//maps.google.com/maps/contrib/111783699125803065400",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocJTJFhvPo4ILt5u2jKLk0mKNHP7ciABG3C8gh--w-OXRQ=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/photos/AcJnMuE-k1drUw6Vxopay4Dkda7oFCvqaZ_xSJE9h41RbsZrDA-pGCwfYF092aMrgbBCZ-SlBNBhj6D4_aO3hbeiBZ1knAMx7nXGkpCM6nuudoDsgwyPTHzoZX9ieGlEfIeZl0Ggdy6uqtO8KxqvPSN0Pq4NXJsEpSJkpHZE",
            "widthPx": 4032,
            "heightPx": 2268,
            "authorAttributions": [
              {
                "displayName": "David McDougall",
                "uri": "//maps.google.com/maps/contrib/104542781238889448685",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUaoY7D87g83ezDaIqjaJnRXfmt5e3eFsuYGHVxOC5Zhjk=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/photos/AcJnMuHIjl1GK9lY5YY5Fu8yubwhwNue1M7XgLYerogaWE1m7Hze6QRpoJ5lCAu44DcfCTFC9L8_xx0H36gBXZltQoLe_z-5oPtZWMxf1ZpXX1v2CJjlKMDPKqr2PrIhLcoiikhLMqIOOzoGuCp-3W4ECyt6sp-BEKV0O9IP",
            "widthPx": 4000,
            "heightPx": 3000,
            "authorAttributions": [
              {
                "displayName": "Connor Caldicott",
                "uri": "//maps.google.com/maps/contrib/100498708750397517057",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXqaYGnqdFUpjLedn_hoawCU7HkxQVROWSPj9u5QUE3Jde8=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/photos/AcJnMuERB3hRg6ARJo69uRedlg1F7bgr3019WDfl7Jr1GJ4y73G4FePdSQ9nnVVdAvqZQSQTXmVhMySBf5dhZDbj2CWkwQp3d7_uZYyvtXv4GdwFKvsHmktWFj4TQbupdbFHMwOzuSamYUAAIiZGUvMhDqc3A_0p7nfNHhTm",
            "widthPx": 3456,
            "heightPx": 4608,
            "authorAttributions": [
              {
                "displayName": "Wandalynn Boutilier",
                "uri": "//maps.google.com/maps/contrib/110628938890677960228",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWP4eoo_FdVzVQWq71Qr7d3VKhtLaM6XXoTZ5Di2fdTeNZR=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/photos/AcJnMuEO3iUEJw3Xz6b-biKqyZ0h7mVX27JIVrRpPU0G_mbHGZBc1pEVG1i8Ym_y3PB_ZrOkX4qcq91n6QKtODhSwGtVxOlSedee84nCjvHbbSN80coiM9JcOa8sGGXppLVgmdi-dhCcQ4JkFEFndWLPBTFWYFzKMTk-uqzn",
            "widthPx": 2688,
            "heightPx": 1520,
            "authorAttributions": [
              {
                "displayName": "Nik kay",
                "uri": "//maps.google.com/maps/contrib/108651044383285608722",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWqvzdhy8yygCgYsHgMsMzzNWloA3RggMT14HFLlmpELeE=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/photos/AcJnMuGjMjNbgYvC6PE1TuBSATZ7vY_zUIb9e-adPsLYHsMJjsLB4SQ9fb_zqOz6z4ILZqIzpsRR8bY4NoWJpHMtTNsz_TfUXx1WaZe9tiItz0dYJHauhiissiZIBHutNXkmF4ZQ2FSyhMSj2RNwlo1_k_oUZepCwovq9cOD",
            "widthPx": 2988,
            "heightPx": 3984,
            "authorAttributions": [
              {
                "displayName": "Dilini Fernando-McCrae",
                "uri": "//maps.google.com/maps/contrib/100995907356487998778",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVRQyUkN2iezN5gnzHA2tEMcvR1lroZIAkIxRye9k_zm6c=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJK6rwXYgjWksRzsb6hhVynyo/photos/AcJnMuGHFq-S4mNU1xFRwfYj2N73akt3O8lDfNytHC42ZZfI5LBtwFTgUH_HqmG_UiPd3LaGhkFT0ElZ0UKKtq9AvO2sNtfCdOZp0mj3HX50iYdRXkezeiTfkuSGnzvWx6C7ci2bRjtVlVEbVepvAb5L7KPkl9aO3YdOB8XK",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Sachin Shrivas",
                "uri": "//maps.google.com/maps/contrib/114035485031102724133",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjV1RKflcKyAjerB-QxD_5IVOC1dvqtRatIRaGY--IEfLzWQ=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM",
        "id": "ChIJGeVl7EAgWksRYJnJpn4ucFM",
        "types": [
          "grocery_store",
          "pharmacy",
          "bakery",
          "health",
          "store",
          "point_of_interest",
          "food",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 450-5317",
        "internationalPhoneNumber": "+1 902-450-5317",
        "formattedAddress": "210 Chain Lake Dr, Halifax, NS B3S 1A2, Canada",
        "addressComponents": [
          {
            "longText": "210",
            "shortText": "210",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Chain Lake Drive",
            "shortText": "Chain Lake Dr",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Clayton Park West",
            "shortText": "Clayton Park West",
            "types": [
              "sublocality_level_1",
              "sublocality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax",
            "shortText": "Halifax",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B3S 1A2",
            "shortText": "B3S 1A2",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRM83F+88",
          "compoundCode": "M83F+88 Halifax, NS, Canada"
        },
        "location": {
          "latitude": 44.653279999999995,
          "longitude": -63.676681
        },
        "viewport": {
          "low": {
            "latitude": 44.6519483697085,
            "longitude": -63.678045980291508
          },
          "high": {
            "latitude": 44.6546463302915,
            "longitude": -63.675348019708494
          }
        },
        "rating": 4.2,
        "googleMapsUri": "https://maps.google.com/?cid=6012356624038599008",
        "websiteUri": "https://www.atlanticsuperstore.ca/store-locator/details/0358?utm_source=G&utm_medium=LPM&utm_campaign=Loblaws",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 20,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 22,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: 7:00 AM – 10:00 PM",
            "Sunday: 8:00 AM – 8:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e210 Chain Lake Dr\u003c/span\u003e, \u003cspan class=\"locality\"\u003eHalifax\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB3S 1A2\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 1415,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/shoppingcart_pinlet",
        "iconBackgroundColor": "#4B96F3",
        "displayName": {
          "text": "Atlantic Superstore Chain Lake Drive",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Grocery Store",
          "languageCode": "en-US"
        },
        "delivery": true,
        "curbsidePickup": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 20,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: Closed",
            "Sunday: 8:00 AM – 8:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "grocery_store",
        "shortFormattedAddress": "210 Chain Lake Dr, Halifax",
        "reviews": [
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/reviews/ChdDSUhNMG9nS0VJQ0FnSUNwc2REOHVnRRAB",
            "relativePublishTimeDescription": "3 months ago",
            "rating": 5,
            "text": {
              "text": "⭐⭐⭐⭐⭐\n\nI’ve visited the Atlantic Superstore on Chain Lake Drive numerous times, and each experience has been a delight. The store is always well-stocked, and the staff is friendly and helpful. The aisles are spacious and well-organized, making my shopping trips efficient. The produce is fresh, and the variety of products available is impressive. I highly recommend this location for all your grocery needs!",
              "languageCode": "en"
            },
            "originalText": {
              "text": "⭐⭐⭐⭐⭐\n\nI’ve visited the Atlantic Superstore on Chain Lake Drive numerous times, and each experience has been a delight. The store is always well-stocked, and the staff is friendly and helpful. The aisles are spacious and well-organized, making my shopping trips efficient. The produce is fresh, and the variety of products available is impressive. I highly recommend this location for all your grocery needs!",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Raida Yessin",
              "uri": "https://www.google.com/maps/contrib/101993419899547359262/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjXHp04jmq1gNivW5IaizQE_Vx6ANGQTc3rNgA64Oych5eOF=s128-c0x00000000-cc-rp-mo-ba6"
            },
            "publishTime": "2023-08-05T17:06:18Z"
          },
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/reviews/ChZDSUhNMG9nS0VJQ0FnSUNacHMzVk9BEAE",
            "relativePublishTimeDescription": "a month ago",
            "rating": 1,
            "text": {
              "text": "Today I watched a worker in the \"COUNTRY OVEN\" section decorating cakes with cream. The pastry chef was not wearing gloves, but she took the cake layers with her bare hands and assembled the cake from them. She did not respond to my request to wear gloves. Now I won't buy cakes from this store.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Today I watched a worker in the \"COUNTRY OVEN\" section decorating cakes with cream. The pastry chef was not wearing gloves, but she took the cake layers with her bare hands and assembled the cake from them. She did not respond to my request to wear gloves. Now I won't buy cakes from this store.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Dmytro Nykonov",
              "uri": "https://www.google.com/maps/contrib/112521647121133433558/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjXmluvFFfZ-yC0Cq9cW9k6-8A23hkkpiqjCy-m2GBlT0WIr=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-09-09T16:35:05Z"
          },
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/reviews/ChdDSUhNMG9nS0VJQ0FnSURtenRxcHNBRRAB",
            "relativePublishTimeDescription": "a year ago",
            "rating": 4,
            "text": {
              "text": "This location has gotten a renovation over the last few months and has great signage pointing to what products are available, especially at the entrance of the store. There is also a Starbucks right at the entrance for your coffee needs. You can sometimes find products on individual carts near the check out marking price cuts as well as on the shelf near the eggs/milk. Customer service is scarce other than those employees filling the shelves or at check out. This store location also has a Joe Fresh, if you intend to buy clothes with your groceries.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "This location has gotten a renovation over the last few months and has great signage pointing to what products are available, especially at the entrance of the store. There is also a Starbucks right at the entrance for your coffee needs. You can sometimes find products on individual carts near the check out marking price cuts as well as on the shelf near the eggs/milk. Customer service is scarce other than those employees filling the shelves or at check out. This store location also has a Joe Fresh, if you intend to buy clothes with your groceries.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "May Zhagro",
              "uri": "https://www.google.com/maps/contrib/105333018679066876319/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjXy_JoSAGIblIHlQM4pZgurosaVok4ghEwKl8uvnCQMWyE=s128-c0x00000000-cc-rp-mo-ba6"
            },
            "publishTime": "2022-01-28T15:46:49Z"
          },
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/reviews/ChdDSUhNMG9nS0VJQ0FnSURadnFUUW9BRRAB",
            "relativePublishTimeDescription": "a month ago",
            "rating": 5,
            "text": {
              "text": "Pretty much you can get anything you need here.  From promise you to call to children's toys to that obscure vitamin that you can't find anywhere else.\nStaff is friendly and all the departments are actively manned.\nTip for you: sales end on Thursdays...",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Pretty much you can get anything you need here.  From promise you to call to children's toys to that obscure vitamin that you can't find anywhere else.\nStaff is friendly and all the departments are actively manned.\nTip for you: sales end on Thursdays...",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "The Ainzlee",
              "uri": "https://www.google.com/maps/contrib/109571565666438771271/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjUUQ798xD-mJElDGzC4B_rS3FfgDxx2iWzwJv8T5Es0Afk=s128-c0x00000000-cc-rp-mo-ba5"
            },
            "publishTime": "2023-10-01T20:58:31Z"
          },
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/reviews/ChZDSUhNMG9nS0VJQ0FnSUQwaE4zWkNnEAE",
            "relativePublishTimeDescription": "2 years ago",
            "rating": 4,
            "text": {
              "text": "The store is clean, and we usually find everything we need. My only feedback is that sometimes when we need to ask staff for help finding something, some are really helpful and some dont seem particularly interested in helping. It is great that the location of this store is close to so many others that we visit on a regular, weekly basis.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "The store is clean, and we usually find everything we need. My only feedback is that sometimes when we need to ask staff for help finding something, some are really helpful and some dont seem particularly interested in helping. It is great that the location of this store is close to so many others that we visit on a regular, weekly basis.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Ashlan Potts",
              "uri": "https://www.google.com/maps/contrib/102363405793038942508/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjWEIrP0KpmrFmfCkDjnNB51S5edTTZGuNAaZ4NmLDBsRpgc=s128-c0x00000000-cc-rp-mo-ba6"
            },
            "publishTime": "2021-02-20T21:17:48Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/photos/AcJnMuGoi6eBlT4UAmS4H0hg1wxTGXMzIgcu_jtCezn6HcPBiclNmq5l45049TIJgtpb9cSpZeybx6hOjyEUOhnT8GNVEf2yJZ9ASHdVOMX8TrVf7-di9FbtTdtUxEcI4SFR1ardiTkqPU9a-gMn4jzcoCcX5gFzAnTtjTSA",
            "widthPx": 4032,
            "heightPx": 1960,
            "authorAttributions": [
              {
                "displayName": "Gordie Clyke",
                "uri": "//maps.google.com/maps/contrib/112224133942664271098",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocKkfU-3HE5U38SiUDmhm_dO8Y-byqrg53rHBNmtrcDF=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/photos/AcJnMuHdOfHLy7aSpvEousSHB7yYfh58hVjli8E7DNnDh7klyRJ3gx9VuYo_uGb25R-JK0YcJlRqFms1SvpQdXPA0XDLJGs42Pv1zZh2w5YCCZmxCm763jfTn5mnnqQcvxpUAy8bqjlJkQ8XCeKeWkLg-KsV1C0q0JvKY9sA",
            "widthPx": 4640,
            "heightPx": 2610,
            "authorAttributions": [
              {
                "displayName": "Gordon Sleigh",
                "uri": "//maps.google.com/maps/contrib/100346821651193820892",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXti4b5zyAhQ_gJikEta7t1_uuaEUhmTx6QwXK92uCBzrv1=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/photos/AcJnMuF4_2IS5SAuWCQGa8Ny_I9X41je4m7m6t4dC_hyrFOtkaM3r-lTJNsQ82lZ1tzOOWbt5ceEbwiPHW46rIoBMlR4Wn-0KUups8z8W3mroJ_pqka4giLzycbOOleHk6rfcqwgxxWyFV185KDz0W-bdvWsrGtYSDF1K-Bz",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Adam Deutsch",
                "uri": "//maps.google.com/maps/contrib/102251706085878833123",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWRsKW-Wwc4YC2HOvp0oa6asP1uP7ZfVta7HoNA7QK_-Ds=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/photos/AcJnMuHEhEEh0e3HR2uA6Rnjir-rJkecmM1Fzg1FFl87U-0PPaWtinngguO5B8Xi3J4PnmT75p03WVd-AVur5A9t_FQIfHIsQ84gK4lPsXGY6rSM66peg96KC0ltfhLAVgGvPkywBP_iQzY2FOKjErj47K3Q2TP4CdU3_TSE",
            "widthPx": 2268,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Anton Haiovyi",
                "uri": "//maps.google.com/maps/contrib/118070601343941119902",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocIRLl98JfwQl1EDcLR8mRiNzj4HdCsBksWL_cp7bvho=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/photos/AcJnMuHqyxClBkxV0pnEDWRYfGsQFHzi6yRYSkcK6AstRiVJqwylpMGmESgq7q7RHyFjje37q5KRgFT7bXVGpzTLrk2nl-sAqKCXyNIYt_kYvGdZCMsq4K_kvmVN9YfH_B5SzIlZu5DPSb3n4VxhGdBR7s2lTki1DgdsVQyM",
            "widthPx": 1836,
            "heightPx": 3264,
            "authorAttributions": [
              {
                "displayName": "Ryan MacDonald",
                "uri": "//maps.google.com/maps/contrib/110663608404542475582",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXbYhVZAYKwzg3s5LzR82DTX8KQ7HPrGQ1htSGBVkYPxw=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/photos/AcJnMuFqPMGzqCfpBwPBXLh4aJBfpVsEQNkdTZhyP9CMP80PbI4U2kxxTJUkaydli0BGhr7hxLmwCMUzvlrfMnU415GPpJZV8tBRX6Xs6xCoT-2jp_tFOmiBaCeXWm756UqDd5LlVpRiUnE3lSHoY0zYKil5fxz6ZyWpCW3b",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "May Zhagro",
                "uri": "//maps.google.com/maps/contrib/105333018679066876319",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXy_JoSAGIblIHlQM4pZgurosaVok4ghEwKl8uvnCQMWyE=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/photos/AcJnMuHwUfWRR9eEZRj1ZN-FThDszW2eiBX0vcWDLKCZRD10KhfNLzdhxTaoMyXblgl69sZJ6mkptfjt1JkRxBntyN8cCidHlDPOcVvVLr2zbmlFz3SCfpdCvHozxa_w9Vo_PUjLOoX2tn3Y0pXNsIVsBVyxcpJFjYxtT84v",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Boris Abramchenko",
                "uri": "//maps.google.com/maps/contrib/110028539220088717843",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjULMqRjG-6HUsUytWZYhir2ECunRQeNnCqukNzE9M94Ogg=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/photos/AcJnMuG9o-e68ckG5O2HK2s4uHlerrc5koIGy7VAt6y6koQDTUcBUQeueGH9QY5LoQT1ENzQsQWtTY1oCXPLJ_yP7n0FvSt255g5DVmPqZAO4d9FlckEHpzjDXEzhkGnUY2lImQAf_KQMRmtwC9958DMFYX-jPNpxVeufSaC",
            "widthPx": 1080,
            "heightPx": 1920,
            "authorAttributions": [
              {
                "displayName": "Mark Emmanuel",
                "uri": "//maps.google.com/maps/contrib/113921469700562173833",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXFhoohQmAHb6LmP5rR4F6AtU6i0ptzPhG39u6KLVx1cw5O=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/photos/AcJnMuFjf7cEPRpziY8sLHM86zWzezq73SgwnZDIPFmCzZGI60SRJNWtGwR6bm4lWzMqT5tWqNqeCcBdqwVWuaUsiLGxBeReNzFvlmUnjST7FNO-18-cI1x3q1-60FsfrMqPg7EdicCelsA_v0eiBa_I33EfhMbfU8ygdTQj",
            "widthPx": 1080,
            "heightPx": 1920,
            "authorAttributions": [
              {
                "displayName": "Bas Dawod",
                "uri": "//maps.google.com/maps/contrib/102250955483504168031",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocIUxEHgqaoOeJOKMySetnMKtvm9u87ULKUV8-K3SySJTuI=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJGeVl7EAgWksRYJnJpn4ucFM/photos/AcJnMuEFXb1NOZKCpF16qFBDFMJ3AicUMaiKflBNmEOTAv6tiR3F9P2l3EhT8hr_U415JIKRygAznbNPvrmWDv21RX8PQ9iqUjxu5EJXU4DD8cR6_tAqW9C_DMpJUONuiHSoIzOBj_rrJTaijevR43B82r7vI4necIGOUETo",
            "widthPx": 2268,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Anton Haiovyi",
                "uri": "//maps.google.com/maps/contrib/118070601343941119902",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocIRLl98JfwQl1EDcLR8mRiNzj4HdCsBksWL_cp7bvho=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk",
        "id": "ChIJtWbBjVQgWksRK7mBsFOZeVk",
        "types": [
          "pharmacy",
          "health",
          "store",
          "point_of_interest",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 443-5214",
        "internationalPhoneNumber": "+1 902-443-5214",
        "formattedAddress": "278 Lacewood Dr, Halifax, NS B3M 3N8, Canada",
        "addressComponents": [
          {
            "longText": "278",
            "shortText": "278",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Lacewood Drive",
            "shortText": "Lacewood Dr",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Clayton Park West",
            "shortText": "Clayton Park West",
            "types": [
              "sublocality_level_1",
              "sublocality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax",
            "shortText": "Halifax",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B3M 3N8",
            "shortText": "B3M 3N8",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRM86W+P6",
          "compoundCode": "M86W+P6 Halifax, NS, Canada"
        },
        "location": {
          "latitude": 44.6617902,
          "longitude": -63.6544903
        },
        "viewport": {
          "low": {
            "latitude": 44.6605283697085,
            "longitude": -63.6559138302915
          },
          "high": {
            "latitude": 44.6632263302915,
            "longitude": -63.65321586970849
          }
        },
        "rating": 2.7,
        "googleMapsUri": "https://maps.google.com/?cid=6447352926280202539",
        "websiteUri": "https://stores.shoppersdrugmart.ca/en/store/136/?utm_source=G&utm_medium=lpm&utm_campaign=LPM_SDM",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 0,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 12:00 AM",
            "Tuesday: 8:00 AM – 12:00 AM",
            "Wednesday: 8:00 AM – 12:00 AM",
            "Thursday: 8:00 AM – 12:00 AM",
            "Friday: 8:00 AM – 12:00 AM",
            "Saturday: 8:00 AM – 12:00 AM",
            "Sunday: 8:00 AM – 12:00 AM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e278 Lacewood Dr\u003c/span\u003e, \u003cspan class=\"locality\"\u003eHalifax\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB3M 3N8\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 215,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/pharmacy_pinlet",
        "iconBackgroundColor": "#F88181",
        "displayName": {
          "text": "Shoppers Drug Mart",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Pharmacy",
          "languageCode": "en-US"
        },
        "delivery": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 1,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 23,
                "minute": 59,
                "truncated": true,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 3,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 4,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 5,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 6,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              },
              "close": {
                "day": 0,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 12:00 AM",
            "Tuesday: 8:00 AM – 12:00 AM",
            "Wednesday: 8:00 AM – 12:00 AM",
            "Thursday: 8:00 AM – 12:00 AM",
            "Friday: 8:00 AM – 12:00 AM",
            "Saturday: 8:00 AM – 12:00 AM",
            "Sunday: 8:00 AM – 12:00 AM"
          ]
        },
        "primaryType": "pharmacy",
        "shortFormattedAddress": "278 Lacewood Dr #101, Halifax",
        "reviews": [
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/reviews/ChdDSUhNMG9nS0VJQ0FnSUNwMi1tam9BRRAB",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 1,
            "text": {
              "text": "This pharmacy is dangerous and should be investigated for their incompetence. A pharmacy is a very serious business with little room for error and this pharmacy is not taking their job seriously.\n\nAt least five times in a row my refill was not ready when they said it would be ready, and the last three times they didn't even have the medication I needed in stock when I showed up to pick up my prescription. They didn't even tell me when I called in the refill that they didn't have it. They waited until I showed up to tell me that they didn't have it in stock.\n\nWhen I showed up tonight, again they didn't have my refill ready and again they didn't have my medication in stock when they promised me it would be back in stock on Monday or Tuesday (it is now Thursday).\n\nMany people, including myself, need their medications every day or various bad things will happen. When I got frustrated that they keep putting me in this difficult position over and over again, the pharmacist, instead of figuring out how to make an adjustment so this won't keep happening, called the police on me and had me banned from the store.\n\nThis pharmacy is run by incompetent people who should not be trusted with something as serious as prescription medication. If you get a medication refilled by this pharmacy and it is a medication you absolutely must have every day, then you are in danger. Switch pharmacies immediately, because when push comes to shove, they will call the police on you before they will make adjustments to serve you better.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "This pharmacy is dangerous and should be investigated for their incompetence. A pharmacy is a very serious business with little room for error and this pharmacy is not taking their job seriously.\n\nAt least five times in a row my refill was not ready when they said it would be ready, and the last three times they didn't even have the medication I needed in stock when I showed up to pick up my prescription. They didn't even tell me when I called in the refill that they didn't have it. They waited until I showed up to tell me that they didn't have it in stock.\n\nWhen I showed up tonight, again they didn't have my refill ready and again they didn't have my medication in stock when they promised me it would be back in stock on Monday or Tuesday (it is now Thursday).\n\nMany people, including myself, need their medications every day or various bad things will happen. When I got frustrated that they keep putting me in this difficult position over and over again, the pharmacist, instead of figuring out how to make an adjustment so this won't keep happening, called the police on me and had me banned from the store.\n\nThis pharmacy is run by incompetent people who should not be trusted with something as serious as prescription medication. If you get a medication refilled by this pharmacy and it is a medication you absolutely must have every day, then you are in danger. Switch pharmacies immediately, because when push comes to shove, they will call the police on you before they will make adjustments to serve you better.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Adam",
              "uri": "https://www.google.com/maps/contrib/113275878131849653618/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocI9SDKCE0gay0P9K0G5RULXcXnqo9TZjgz_CqFeYRrv=s128-c0x00000000-cc-rp-mo-ba2"
            },
            "publishTime": "2023-08-11T03:50:46Z"
          },
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/reviews/ChZDSUhNMG9nS0VJQ0FnSURGb0ppbkRnEAE",
            "relativePublishTimeDescription": "in the last week",
            "rating": 1,
            "text": {
              "text": "This shoppers along with all the others I’ve experienced across Canada is terrible. If I have time to write a review while on hold you are not a good pharmacy. Stop providing such poor service.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "This shoppers along with all the others I’ve experienced across Canada is terrible. If I have time to write a review while on hold you are not a good pharmacy. Stop providing such poor service.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Hugh Richards",
              "uri": "https://www.google.com/maps/contrib/118361044633161766272/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjXXUvPhjD0uVzHydEQNC6bbzj8vBcQY-iIg9M-2CxMdWg=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-11-03T20:49:17Z"
          },
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/reviews/ChdDSUhNMG9nS0VJQ0FnSUNGd2QzczBBRRAB",
            "relativePublishTimeDescription": "a week ago",
            "rating": 1,
            "text": {
              "text": "My visit to the Cosmetics department with my teenage daughter was very unwelcoming!!! We were made to feel like a potential shoplifter by the two female staff members. They stood very close and were unhelpful even when I spent $130 on Cosmetics! Will not return and will go to Sephora instead.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "My visit to the Cosmetics department with my teenage daughter was very unwelcoming!!! We were made to feel like a potential shoplifter by the two female staff members. They stood very close and were unhelpful even when I spent $130 on Cosmetics! Will not return and will go to Sephora instead.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Stephanie Taylor",
              "uri": "https://www.google.com/maps/contrib/101970861069776745715/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjWNiED8nbqBcHIVNofCWcN67V8PS7k6DGaCZtaci7bniG0=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-28T13:28:26Z"
          },
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/reviews/ChdDSUhNMG9nS0VJQ0FnSUNKNGZyOTdnRRAB",
            "relativePublishTimeDescription": "4 months ago",
            "rating": 1,
            "text": {
              "text": "Really awful customer experience at the pharmacy. It almost feels like the pharmacists take pleasure in torturing their customers. I had to wait in line for 15 minutes when there was just one customer in front of me, after that I was told it would take 30 minutes to fill the prescription. Then I came back after 2 hours and I had to wait again in the line for 20 minutes and then I was told it will take another 15 minutes to pick the prescription.\n\nLack of empathy for customers is their hallmark. Customers who are in pain or suffering don't need more torture from these awful pharmacists.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Really awful customer experience at the pharmacy. It almost feels like the pharmacists take pleasure in torturing their customers. I had to wait in line for 15 minutes when there was just one customer in front of me, after that I was told it would take 30 minutes to fill the prescription. Then I came back after 2 hours and I had to wait again in the line for 20 minutes and then I was told it will take another 15 minutes to pick the prescription.\n\nLack of empathy for customers is their hallmark. Customers who are in pain or suffering don't need more torture from these awful pharmacists.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "muffin",
              "uri": "https://www.google.com/maps/contrib/110661456840197824829/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjUJu38Yo3IJDSnrB8Nm7ubGClFYxMVfDNZggsOVybm43Qt-=s128-c0x00000000-cc-rp-mo-ba4"
            },
            "publishTime": "2023-06-28T23:43:55Z"
          },
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/reviews/ChZDSUhNMG9nS0VJQ0FnSUNwbDVENWF3EAE",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 5,
            "text": {
              "text": "I went in here today to get a prescription filled for Freestyle Libre 2 sensors.  I had pulled one off by accident early on, so was refilling the months supply after only 2 weeks.  My benefits wouldn't cover the early renewal, but Devanshi came to my rescue!  She knew exactly what to do, and got the system to process so my benefits would cover it.  Not only did she save me 250.00, she made my night, and she is officially my favorite employee at this store.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "I went in here today to get a prescription filled for Freestyle Libre 2 sensors.  I had pulled one off by accident early on, so was refilling the months supply after only 2 weeks.  My benefits wouldn't cover the early renewal, but Devanshi came to my rescue!  She knew exactly what to do, and got the system to process so my benefits would cover it.  Not only did she save me 250.00, she made my night, and she is officially my favorite employee at this store.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Joceton",
              "uri": "https://www.google.com/maps/contrib/112393630543141324746/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjV3GADcGWiLnNuR-XIArDv1Z7cbCWITv47-Yu7WePp60A=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-08-12T01:07:48Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/photos/AcJnMuHcjCKkpydSG31vBQNcoLrDYt3Y-XYNIbZZIC2UsjqArg93iYfw3TrCy2tLOe3r31Vv_hNlNtNl5WsfsmbE4w56IthQx2DVMtXrt0YO8URQAHOnT_BXIvSfL54XeXWh7wa8vIHpVDLmaJJizv_TX_ltA4GmA9fDEN9k",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Thiago Andrade",
                "uri": "//maps.google.com/maps/contrib/100247182080374805499",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVolPbutGoGQV4WJ8A8EITJagmhEFHlNa1rdvU_yEXLheE=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/photos/AcJnMuFnBqDQfeuOyaL6ZttM7iKcE3J8krV6w3DXp36CzFEWQ19rhdHktUwlsm8LFf3vKNcW1vwCv4XlD1KMcwrI_s9kbvIdxQTmEsfOBjxNeM_wx9GZ8TlDjV4XwwEjWDQP50eL61VAAf5czfIReZbhlsMuUiE9Vb-_wzMD",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Jeanne J",
                "uri": "//maps.google.com/maps/contrib/109874853632128697503",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocI3CQ1fgHbD1Wm4UXUKMGL07TE9K4YcSHTlwfTAVEISa4w=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/photos/AcJnMuG5v4PLCHD5pz7cpTZQ564E2-UutmflI-kA8jSGqXxLo-t_BnHlG4p2h7FzJ7yXuHwP4_GLpUOi41D4fKP6lqM02FSX-RJLYz2rIDFPZ-CVFdFaPThNI4jFX0BVZarW2SaN-9alNRQ1-EmR4ZDxS41-Ep8ueBnEHW-S",
            "widthPx": 1944,
            "heightPx": 2592,
            "authorAttributions": [
              {
                "displayName": "Andrew McDonald",
                "uri": "//maps.google.com/maps/contrib/112878226686136949541",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUM911SnvMrNUBVXrwa8ugJICa3GJhICkYc2xhRkGlyTL9g=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/photos/AcJnMuEo4lDbyDroteSAnxz21Emh7_J2-F7K3NZu269mkNbUewbYB5jzaHr0oVeNwBwuduMCO2TH3rZfVu-fI4KqCl6wv7d0kHFWNFOCJaySm_-FmN0x5S_5kQH80fHxipuB9N1UA-T_5rD0pTLtUxWNY1AvuC0xnzPA7_ct",
            "widthPx": 4128,
            "heightPx": 2322,
            "authorAttributions": [
              {
                "displayName": "RJ",
                "uri": "//maps.google.com/maps/contrib/114935723290469735947",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjV2FoKlawpuX2pDASKMHJLepMuXbD_dXZJS05M-bwm0sNU=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/photos/AcJnMuErC-L9qPwPFgCK9Sz6K29NHEgE0tnCjEcA4D1sBbq8pQRHU2ECJ81evWwf7TFR8ajONkoqOg6XlNy0EjIeK3RMlHUi1yNJD-nk16Tbg5B8ydE10G4BNCypEhOLyDiJ1B-J1wTOFMjUsMhBxgT920kvkFQ0Z1233OyB",
            "widthPx": 4032,
            "heightPx": 2268,
            "authorAttributions": [
              {
                "displayName": "John Hayne",
                "uri": "//maps.google.com/maps/contrib/107762529086617450118",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWPvGMsGxjbWhaD-b_a3XFcAZDHOoEk9Kbot9QplaMWef6j=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/photos/AcJnMuGdpXgJMINl4-Yla9FHYOfk_rZVy8C0OLuntllBDW6OxpMfLObI3u-jaq-7zzU66NEj46KDrhqCqTi6XEIL3Upfcq-qiSQvL-kJF4rIhfLU3Zv8Ci6s_NDlRq6s4M2bloY_oe08u2vft9ixnmIvS6qzRIqjU7C99qXg",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Shahani Hashim",
                "uri": "//maps.google.com/maps/contrib/101872148269003181897",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocIm1XKPOv1fr8W1Ko70guNfba44awACsa9AvGrh2GBA=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/photos/AcJnMuEvSRhBvt0S4TQmoUdlYSL_8PUkvzbKwmIOKTB0iTQg1bX0jpdzF-suSzODOP5ZdqmLjuzYWEv-jMROKVAvwJ4bXkeIZ067tLwD12wpHdlxEB1WGpDmlOZrbxk7TWauQl6YGEXB4cGTPFAx8NkhYJnbTLTLgowoOD__",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Mandeep Singh",
                "uri": "//maps.google.com/maps/contrib/104831188828084657498",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVOAg_X7YtYygjBfwSaJx-Y1lbAiXw2N1y_yGqAJ0UK4yQ=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/photos/AcJnMuGb0-nfZShui0Eam3YP7B37bB2S2efeDNCZqYpKrnFJiCSqXj9xDG-b2GDee_77-HYUbJHQTht0rZSKlWqDzuJVS5xBtRVal46LLPYQ10OeryL3xMGRKzCrBUOsfoX9AbxTyaadL39frw7qN0OvlRcgDOFYqXjFaHna",
            "widthPx": 4032,
            "heightPx": 2268,
            "authorAttributions": [
              {
                "displayName": "John Hayne",
                "uri": "//maps.google.com/maps/contrib/107762529086617450118",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWPvGMsGxjbWhaD-b_a3XFcAZDHOoEk9Kbot9QplaMWef6j=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/photos/AcJnMuGYPWpwQxQKBrGkRSYTJ94_Xtb9dbgkA0P2RDbHk41w5Z2Tc0XBronbbmG5bDbZzSEr3xyGVaY7-SgC9Zl1BiUvO5uAnHDcNXYaDtx_TV4x98KZnkZCkxc5gUwtBp3b4WI0BMohJCu7L2ouW2yLu-_7NsweZ5SncVq8",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Thiago Andrade",
                "uri": "//maps.google.com/maps/contrib/100247182080374805499",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVolPbutGoGQV4WJ8A8EITJagmhEFHlNa1rdvU_yEXLheE=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtWbBjVQgWksRK7mBsFOZeVk/photos/AcJnMuGQ30s3x2O1ePe0y9aLm7TkU7nC6_HwNRLTm7jUtVoLAhibmBFE8hQS7D7zwYH1KDlv78biwF_RUqKmLZFlxi83EdkiIv5ZcBrlr9B1bKfZ_9gYvpDs3t2k9hRuX8oU9IwPKgR8PE0pt2WetPR4MKx4Rxc61Yl7WQdE",
            "widthPx": 4128,
            "heightPx": 2322,
            "authorAttributions": [
              {
                "displayName": "RJ",
                "uri": "//maps.google.com/maps/contrib/114935723290469735947",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjV2FoKlawpuX2pDASKMHJLepMuXbD_dXZJS05M-bwm0sNU=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk",
        "id": "ChIJcwctt8WJWUsRAnPeEFfDfPk",
        "types": [
          "grocery_store",
          "pharmacy",
          "bakery",
          "health",
          "store",
          "point_of_interest",
          "food",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 832-3117",
        "internationalPhoneNumber": "+1 902-832-3117",
        "formattedAddress": "1650 Bedford Hwy, Bedford, NS B4A 4J7, Canada",
        "addressComponents": [
          {
            "longText": "1650",
            "shortText": "1650",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Bedford Highway",
            "shortText": "Bedford Hwy",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Bedford",
            "shortText": "Bedford",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B4A 4J7",
            "shortText": "B4A 4J7",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRP8MR+MW",
          "compoundCode": "P8MR+MW Bedford, NS, Canada"
        },
        "location": {
          "latitude": 44.734248,
          "longitude": -63.657636000000004
        },
        "viewport": {
          "low": {
            "latitude": 44.732875369708495,
            "longitude": -63.6587210802915
          },
          "high": {
            "latitude": 44.735573330291494,
            "longitude": -63.656023119708493
          }
        },
        "rating": 4.2,
        "googleMapsUri": "https://maps.google.com/?cid=17977458591268762370",
        "websiteUri": "https://www.atlanticsuperstore.ca/store-locator/details/0378?utm_source=G&utm_medium=LPM&utm_campaign=Loblaws",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 21,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 22,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: 7:00 AM – 10:00 PM",
            "Sunday: 8:00 AM – 9:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e1650 Bedford Hwy\u003c/span\u003e, \u003cspan class=\"locality\"\u003eBedford\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB4A 4J7\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 972,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/shoppingcart_pinlet",
        "iconBackgroundColor": "#4B96F3",
        "displayName": {
          "text": "Atlantic Superstore Bedford Highway",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Grocery Store",
          "languageCode": "en-US"
        },
        "delivery": true,
        "curbsidePickup": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 21,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: Closed",
            "Sunday: 8:00 AM – 9:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "grocery_store",
        "shortFormattedAddress": "Parking lot, 1650 Bedford Hwy, Bedford",
        "reviews": [
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/reviews/ChdDSUhNMG9nS0VJQ0FnSURac0t2LXVRRRAB",
            "relativePublishTimeDescription": "a month ago",
            "rating": 1,
            "text": {
              "text": "I bought a premade rice dish that I was looking forward to heating up and eating in the upstairs dining section, but there's no microwave.\n\nI can see a microwave through locked doors with a sign on the window that says Notice Employees Only. I rang my groceries up myself and paid, but I guess I didn't do enough work to access the microwave and have a hot meal today?\n\nWhat a clown show. I asked some employees and they said they get asked for a microwave several times a day, but nope, no microwave for the customers. The management can go fugg themselves. Do better. 🤡",
              "languageCode": "en"
            },
            "originalText": {
              "text": "I bought a premade rice dish that I was looking forward to heating up and eating in the upstairs dining section, but there's no microwave.\n\nI can see a microwave through locked doors with a sign on the window that says Notice Employees Only. I rang my groceries up myself and paid, but I guess I didn't do enough work to access the microwave and have a hot meal today?\n\nWhat a clown show. I asked some employees and they said they get asked for a microwave several times a day, but nope, no microwave for the customers. The management can go fugg themselves. Do better. 🤡",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Whitey Whitey",
              "uri": "https://www.google.com/maps/contrib/115162718539031723696/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocKjgDX6di_dNej8r0nBh_VUETmGdFHhneyJbDg13oHP=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-09-22T19:50:42Z"
          },
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/reviews/ChZDSUhNMG9nS0VJQ0FnSUQ1OXVibEFREAE",
            "relativePublishTimeDescription": "2 weeks ago",
            "rating": 1,
            "text": {
              "text": "Just save yourself the trouble and don’t use the online order and pickup service. Reserved a time for 3:30-4:00. Arrived at about 3:45 despite not getting an alert that my order was ready. I then called the store a little after 4:00 and was told they were running behind and that my order wasn’t started yet, but should be ready by 5 or 5:30. I understand things happen and you get behind, but to not give any sort of heads up and be told it could be another hour or more until your order is ready is unacceptable. The purpose of the online ordering is the convenience of it being ready during the reserved time slot",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Just save yourself the trouble and don’t use the online order and pickup service. Reserved a time for 3:30-4:00. Arrived at about 3:45 despite not getting an alert that my order was ready. I then called the store a little after 4:00 and was told they were running behind and that my order wasn’t started yet, but should be ready by 5 or 5:30. I understand things happen and you get behind, but to not give any sort of heads up and be told it could be another hour or more until your order is ready is unacceptable. The purpose of the online ordering is the convenience of it being ready during the reserved time slot",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Don Bergman",
              "uri": "https://www.google.com/maps/contrib/105884082352304310452/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocJBgBXIsQriqtGZdW_4rI76EEHexk0q72HTEW6xtZTn=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-24T12:34:53Z"
          },
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/reviews/ChZDSUhNMG9nS0VJQ0FnSUNab2NxdlRREAE",
            "relativePublishTimeDescription": "a month ago",
            "rating": 1,
            "text": {
              "text": "Never again. Bad management. An extremely poor experience with my PC Express pickup order. I arrived during my reserved time slot and was informed that my order would not be ready for another four hours due to staffing issues. Because I did not receive advance notice, a logical explanation (I was the only customer parked in the PC Express pickup area for a full half hour) or an apology, I cancelled my order and took my business to Bedford West Superstore. Bedford West has always provided me excellent service and prompt updates.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Never again. Bad management. An extremely poor experience with my PC Express pickup order. I arrived during my reserved time slot and was informed that my order would not be ready for another four hours due to staffing issues. Because I did not receive advance notice, a logical explanation (I was the only customer parked in the PC Express pickup area for a full half hour) or an apology, I cancelled my order and took my business to Bedford West Superstore. Bedford West has always provided me excellent service and prompt updates.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Ryan Bauer",
              "uri": "https://www.google.com/maps/contrib/107235676100419823296/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjVLvf5dPFfiIFvXUz28841z9Ez2XsnnCN-BACYn5FRjyg=s128-c0x00000000-cc-rp-mo-ba2"
            },
            "publishTime": "2023-09-12T01:22:33Z"
          },
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/reviews/ChZDSUhNMG9nS0VJQ0FnSUQ1bVp6SWZBEAE",
            "relativePublishTimeDescription": "a week ago",
            "rating": 1,
            "text": {
              "text": "This Store is an absolute DISASTER!!!!!! the management cant get anything straight. DONT SHOP HERE. they have rats all through the store, if you stop and watch youll see the mice running all over the place. been horrible since the floods but still. SHAME ON BEDFORD SUPERSTORE. HORRIBLE service and horrible store to shop in. Galen Weston should be upset if he saw how the management treat the staff in front of customers. just my awful experience. the bayers lake store is worth the drive or even the closer Sackville superstore is great. Just an FYI for anything who is changing up stores. Also Hogan court is NEW and FANTASTIC!!!!!!!",
              "languageCode": "en"
            },
            "originalText": {
              "text": "This Store is an absolute DISASTER!!!!!! the management cant get anything straight. DONT SHOP HERE. they have rats all through the store, if you stop and watch youll see the mice running all over the place. been horrible since the floods but still. SHAME ON BEDFORD SUPERSTORE. HORRIBLE service and horrible store to shop in. Galen Weston should be upset if he saw how the management treat the staff in front of customers. just my awful experience. the bayers lake store is worth the drive or even the closer Sackville superstore is great. Just an FYI for anything who is changing up stores. Also Hogan court is NEW and FANTASTIC!!!!!!!",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Collin Riddiford",
              "uri": "https://www.google.com/maps/contrib/100380649600745174637/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocIlmRWbjJp1l_tJhDho2sfvBJYuzJD-F_u9XSEBQ8tw=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-26T18:08:58Z"
          },
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/reviews/ChZDSUhNMG9nS0VJQ0FnSUM1MGVPVExnEAE",
            "relativePublishTimeDescription": "3 weeks ago",
            "rating": 5,
            "text": {
              "text": "Found what I was looking for in both the international food section and the childrens clothing section. And, had the pleasure of interacting with the most pleasant and hilarious cashier when I checked out. I wish I'd gotten their name because they were wonderful😊",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Found what I was looking for in both the international food section and the childrens clothing section. And, had the pleasure of interacting with the most pleasant and hilarious cashier when I checked out. I wish I'd gotten their name because they were wonderful😊",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Brittany Ryan",
              "uri": "https://www.google.com/maps/contrib/116529283867330791915/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjUI2T9ukzAfrnHDvhgfW6igvsFVNNseqMfmpZaoSLpXMn8=s128-c0x00000000-cc-rp-mo-ba4"
            },
            "publishTime": "2023-10-15T01:22:32Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/photos/AcJnMuHhEMBceFBJqUzXBXWjUIhtg-T4DRY6ZrIJ6wtMFec9NqRW2F6b0jqd41CtwKHRDLHmW-dQcdYfQJB56ksmnBZ9xmms3CpKpz-8SAIf1BP8-1stFHuvhXO_Xuly4q6kRD9OdvYa4SmzXDx4nqIsgIpcOW7nMpsWJZjb",
            "widthPx": 1920,
            "heightPx": 1080,
            "authorAttributions": [
              {
                "displayName": "Michele McGroty",
                "uri": "//maps.google.com/maps/contrib/116846480703541278217",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUhtTPw-6G6XGEwbaov8D6CnDCb7zWuz9LMyAfHIbdIEJ3h=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/photos/AcJnMuEyXGEUqakOGt16jl-EwseAHSYvOG4DAs-5LKIgMX1XCkDt2Cq0Myqwas3QIhFHo5wO0koXG67-rap7ZwE8Tm_786d-UEIrkTMY6a6TixCUivSn6qC3Vl10JBCyHseY7Sv7fDMieNgkFQ0Mccur_2IM9ABBp7nB0KRT",
            "widthPx": 2560,
            "heightPx": 1440,
            "authorAttributions": [
              {
                "displayName": "Warren Atwood",
                "uri": "//maps.google.com/maps/contrib/114050601708424153603",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocJIEdMQbunD-UFC1vg8YD0qPOUIUu-P5apLGf0xvXN8=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/photos/AcJnMuFoqeihyF9aYUyJ7uU5XCwuyGeglLEJNZZaC-bH03ZHg-A35ZdQjplI7Mk-9VN0FkWPfZQZWgV9LzN-NMBSUpN-ec6vDVR2yoBG4izaaHVifUGVoPR1Y8agqY78SHp1Ybr65pXBXFjK2EHCW6YPhpPvH-Cw2j7Oq2iT",
            "widthPx": 3264,
            "heightPx": 2448,
            "authorAttributions": [
              {
                "displayName": "Morley Ward",
                "uri": "//maps.google.com/maps/contrib/117346887011206248353",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocLOixV7lbSbarSUzrahibtMwav-eDk87YsRNi9Zz4Gi=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/photos/AcJnMuHDIgKQpzNVF9EQLhRQV-I_u-_6i8ER9wnTqs2PDiiULNU99dNNVTWFYUzpPC82-7u4uNKDQdc-i8oYTUk5_e4oznN-_Gp4eBJcXuqeMx_oPuN2w1ZkmMwY2hpGA9KEyFE9qLgX7Fdb2HPPXtqcbicmhFIWA0HMlXOd",
            "widthPx": 1920,
            "heightPx": 1080,
            "authorAttributions": [
              {
                "displayName": "Sonia Webb",
                "uri": "//maps.google.com/maps/contrib/108977473794794243040",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocISkiNEc8e-GIiZs3zI5AEVZTIeT4JmFZ-b682NQYIE=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/photos/AcJnMuHuZzbycHSqPzY0xCs1fLcYdgggBEpPfOFr7KDVoRj9LMosqIbRSgl0wH6y9Ig-6tkBI-E_U6D2B_VOGTWDBNS79YP_AhQc9HpfU-2frQQlZ3xAzdYRGwqdV6bD4XAzmc4VLaCDw_sNVf8oaZMkztmna4cbzTPqNI5C",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Michele McGroty",
                "uri": "//maps.google.com/maps/contrib/116846480703541278217",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUhtTPw-6G6XGEwbaov8D6CnDCb7zWuz9LMyAfHIbdIEJ3h=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/photos/AcJnMuED-CPHGif60Q70upSu8YYfaERF7KV9GAak4BelMOW0FvCTzsbWSPD9j5-t8NU4yZM6OUdiWtMPY36pdOENWTQ9M8fnGWUd-_Y7oM5nFVg16iTuPrsd4Q07saKUfs7NEvrBrtXONBY1ZDMXKbm_6wxP3ymD_KcS6p-T",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Angela McMaster",
                "uri": "//maps.google.com/maps/contrib/103703561612404050606",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXMfrY8khOBD84nXipiJ6qKIXt7yHfFlgBjihkxvrSYGg=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/photos/AcJnMuGyZs-aWzz0jeGOGZiBgYZ1Ukw5jqUliBPPtge6T4WC1SUDGfC5AHdOFGeI0C5GFjpyUF5m4q3lf0G2TBfd_pNTlPcIcjVox4t1mMtdE01y1gi5MT1BC-VvlOkZu7snPmosCJBxG-hvAzL4NI1NMpoYBSA44H-KIZMd",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Jay M",
                "uri": "//maps.google.com/maps/contrib/101500284636393472427",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUMdHsY81GGTtygOJ9nmZyHDPL8FmSKv0TOcFfXK2c1Vngx=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/photos/AcJnMuEUpPU2BxiuHPhyLCa6FZFMa50tc6jxslw5L_EjSSUE-i6wP-dmBY52Vf0bp--QP-Fwd3OdDtu2GM_dnipQwCYBKTHxiV_OXSLUBwRNWYoYVfzS5CowvnhBuY_NE9zNz7tV75Dbuowv2oCjx22PDJHWGrFl6qVwmnEe",
            "widthPx": 5312,
            "heightPx": 2988,
            "authorAttributions": [
              {
                "displayName": "photo dork",
                "uri": "//maps.google.com/maps/contrib/103735000690259774234",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUhm_rBqFQQZhHTvCtRJ33beZWTT8fmQqeXZEYg6oA52Y0=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/photos/AcJnMuG2xvgaRmKvHauCKPiXzxmJp1hqhpOFr3hiuSL0zHelLOmORrf3tt6q3cNmCRgowZeI8UFbdQKHiZTowl6UaoaGP8xmmEyf2u9PIEcFKnFC6TIKd-jIiezeLHM1GklqiZVPU72LoHMHaXwcMuk6STMMS6nVBkJstum2",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "BLESSON VARGHESE SAM",
                "uri": "//maps.google.com/maps/contrib/105502534810944557164",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWi77Q81ULqf88Z34qGHbTHPsHQBxjuJ0UUtxpjSl1UVlUM=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJcwctt8WJWUsRAnPeEFfDfPk/photos/AcJnMuG6K4iRlwULNj1-ChFa0mDYmI1KSys7AisWPOHeMtpVf1X86JVW1dnGufzNXsoLpWvIT_Wdz5eJyUBz-cQReKhVrsv0-AVa54E4pu-EQ_N5RivXrsnA677Zq3klJocNYox3O4zx7h2WHT9ghlzBelvIyh6U1tyNzQ9g",
            "widthPx": 4000,
            "heightPx": 3000,
            "authorAttributions": [
              {
                "displayName": "الطرف الاخر",
                "uri": "//maps.google.com/maps/contrib/105029157947961571085",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocLZdxgX0hWjOWjXlxcivoLXdTyDuXAjsCGhtUdcP2fL=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4",
        "id": "ChIJtfAvHXohWksRJN0L5cQLyZ4",
        "types": [
          "pharmacy",
          "health",
          "store",
          "point_of_interest",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 453-3723",
        "internationalPhoneNumber": "+1 902-453-3723",
        "formattedAddress": "6025 Almon St, Halifax, NS B3K 1T9, Canada",
        "addressComponents": [
          {
            "longText": "6025",
            "shortText": "6025",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Almon Street",
            "shortText": "Almon St",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "North End",
            "shortText": "North End",
            "types": [
              "neighborhood",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax",
            "shortText": "Halifax",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B3K 1T9",
            "shortText": "B3K 1T9",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRMC42+X3",
          "compoundCode": "MC42+X3 Halifax, NS, Canada"
        },
        "location": {
          "latitude": 44.657427999999996,
          "longitude": -63.599839
        },
        "viewport": {
          "low": {
            "latitude": 44.655977319708505,
            "longitude": -63.601034530291507
          },
          "high": {
            "latitude": 44.6586752802915,
            "longitude": -63.5983365697085
          }
        },
        "rating": 3.3,
        "googleMapsUri": "https://maps.google.com/?cid=11441689268595711268",
        "websiteUri": "https://stores.shoppersdrugmart.ca/en/store/2008/?utm_source=G&utm_medium=lpm&utm_campaign=LPM_SDM",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 0,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 12:00 AM",
            "Tuesday: 8:00 AM – 12:00 AM",
            "Wednesday: 8:00 AM – 12:00 AM",
            "Thursday: 8:00 AM – 12:00 AM",
            "Friday: 8:00 AM – 12:00 AM",
            "Saturday: 8:00 AM – 12:00 AM",
            "Sunday: 8:00 AM – 12:00 AM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e6025 Almon St\u003c/span\u003e, \u003cspan class=\"locality\"\u003eHalifax\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB3K 1T9\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 111,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/pharmacy_pinlet",
        "iconBackgroundColor": "#F88181",
        "displayName": {
          "text": "Shoppers Drug Mart",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Pharmacy",
          "languageCode": "en-US"
        },
        "delivery": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 1,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 23,
                "minute": 59,
                "truncated": true,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 3,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 4,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 5,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 6,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              },
              "close": {
                "day": 0,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 12:00 AM",
            "Tuesday: 8:00 AM – 12:00 AM",
            "Wednesday: 8:00 AM – 12:00 AM",
            "Thursday: 8:00 AM – 12:00 AM",
            "Friday: 8:00 AM – 12:00 AM",
            "Saturday: 8:00 AM – 12:00 AM",
            "Sunday: 8:00 AM – 12:00 AM"
          ]
        },
        "primaryType": "pharmacy",
        "shortFormattedAddress": "6025 Almon St, Halifax",
        "reviews": [
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/reviews/ChZDSUhNMG9nS0VJQ0FnSUQ1bWFLQk9BEAE",
            "relativePublishTimeDescription": "a week ago",
            "rating": 1,
            "text": {
              "text": "Really poor service at Canada Post counter. After tracking my package and showing delivered, I visited the store for pickup. I was told item was not there and to try the following day. I thought I’d call ahead to save myself the trip. I called at 9:03 AM - no answer, 9:08 AM - no answer. I walked over and the clerk had zero people skills. She told me the item wasn’t there and when I inquired why no one was answering the phone she said the phone hasn’t rung all morning. When I showed her my phone that showed I called twice, she responded “Oh you called before we opened” I told her no I didn’t, I called after 9 AM. Then she tells me her car broke down and that she only got in at 9:30 AM. No apology for any inconvenience and she refused to physically check if the package was there. AVOID location at all costs. I have filed a complaint with SDM corporate office and Canada Post.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Really poor service at Canada Post counter. After tracking my package and showing delivered, I visited the store for pickup. I was told item was not there and to try the following day. I thought I’d call ahead to save myself the trip. I called at 9:03 AM - no answer, 9:08 AM - no answer. I walked over and the clerk had zero people skills. She told me the item wasn’t there and when I inquired why no one was answering the phone she said the phone hasn’t rung all morning. When I showed her my phone that showed I called twice, she responded “Oh you called before we opened” I told her no I didn’t, I called after 9 AM. Then she tells me her car broke down and that she only got in at 9:30 AM. No apology for any inconvenience and she refused to physically check if the package was there. AVOID location at all costs. I have filed a complaint with SDM corporate office and Canada Post.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "v man",
              "uri": "https://www.google.com/maps/contrib/101673507565686529278/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjV05Ob9GdWc7_v4dA2iR06xgg7DC421fOgxj79iBKkN3A=s128-c0x00000000-cc-rp-mo-ba4"
            },
            "publishTime": "2023-10-26T19:13:53Z"
          },
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/reviews/ChdDSUhNMG9nS0VJQ0FnSUQ1NGRqNzdRRRAB",
            "relativePublishTimeDescription": "a week ago",
            "rating": 5,
            "text": {
              "text": "Despite the Pharmacy being very busy I was able to walk into the clinic, receive a test for strep, get the results back and a prescription to treat it within 30 minutes. The pharmacist was one the friendliest and most knowledgable healthcare providers I have ever dealt with - excellent experience!",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Despite the Pharmacy being very busy I was able to walk into the clinic, receive a test for strep, get the results back and a prescription to treat it within 30 minutes. The pharmacist was one the friendliest and most knowledgable healthcare providers I have ever dealt with - excellent experience!",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Lauren Clarke",
              "uri": "https://www.google.com/maps/contrib/100298637306738702902/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocK8exkpmFFVWyefQ5n5DyFyZ-bRnzV8bAM9K5Czk5vj=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-25T14:42:11Z"
          },
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/reviews/ChZDSUhNMG9nS0VJQ0FnSUNwcXAzcFlnEAE",
            "relativePublishTimeDescription": "3 months ago",
            "rating": 1,
            "text": {
              "text": "I've had a relationship with this location for the better part of the last 10 years, but customer service in all areas seems to be on a sharp decline, especially as it pertains to inclusivity (one should not be repeatedly questioned about their identity after presenting ID, for example).\n\nThe location appears to have changed ownership multiple times in the time I've been using it, and it seems like one time where change is not for the better.\n\nOne can only imagine what the workers are dealing with.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "I've had a relationship with this location for the better part of the last 10 years, but customer service in all areas seems to be on a sharp decline, especially as it pertains to inclusivity (one should not be repeatedly questioned about their identity after presenting ID, for example).\n\nThe location appears to have changed ownership multiple times in the time I've been using it, and it seems like one time where change is not for the better.\n\nOne can only imagine what the workers are dealing with.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Caitlyn Horne",
              "uri": "https://www.google.com/maps/contrib/106464438545289968167/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjW2HsG9H7WrBhY2P1D1VU3NsepRtNsqgLj9CBSxXUBj6v0=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-08-01T16:36:38Z"
          },
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/reviews/ChdDSUhNMG9nS0VJQ0FnSUNadU9TX2l3RRAB",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 5,
            "text": {
              "text": "Staff are nice, and the store is usually organized & nice Location",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Staff are nice, and the store is usually organized & nice Location",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Negaresh Navid",
              "uri": "https://www.google.com/maps/contrib/108703806413822740397/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjWZnPeQJJIcaWrVkqDr679G-EcBxMy3S0SH7IEz5fFoWg=s128-c0x00000000-cc-rp-mo-ba5"
            },
            "publishTime": "2023-09-03T21:23:34Z"
          },
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/reviews/ChZDSUhNMG9nS0VJQ0FnSUM1bE03VERREAE",
            "relativePublishTimeDescription": "4 weeks ago",
            "rating": 1,
            "text": {
              "text": "Horrible customer service. Calling with a question for the pharmacy team about my prescription and was asked to be placed on hold. Said ok and that was 25 minutes and counting ago. This isn’t the first time I’ve run into this issue at this location and based on the reviews I’m not the only 1. Need better customer service and support that’s for sure.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Horrible customer service. Calling with a question for the pharmacy team about my prescription and was asked to be placed on hold. Said ok and that was 25 minutes and counting ago. This isn’t the first time I’ve run into this issue at this location and based on the reviews I’m not the only 1. Need better customer service and support that’s for sure.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Kevin Mckay",
              "uri": "https://www.google.com/maps/contrib/114189089915735462773/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocIZgP19gQM0opUZV5wb2b96VHQZJBctQnOPnPGTh0fQ=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-10T19:25:42Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/photos/AcJnMuE44Nhl7F0f5r6_z7FOssF3zTOZ5C7mh6kHm4LwN0GgeeODmiBtWpEnrWGHHGvBD4Hj9vh79jZyRqmyCKvQq8olZE71Q-aztlvVIyC4qFiF--qMNlKvqbbt92lHa5d2esPAPzaN3zFDB73OedaVm8y5d5ILeXvZLSj4",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Jason Michael",
                "uri": "//maps.google.com/maps/contrib/110459525320892059720",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUN9OszsHwhZsCGD78wzk8DtIjfcaI33kF53PPKPn8EYKV5=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/photos/AcJnMuEiIG5cyILeB29VH7DgKi9iT3E_4V8TTE5fRj_p-gzN4hpTrPX_NYVi4EzuTvPyeQTnnqFopfoaSCQ7XWd8R4H1QOfwHePRdnRHLzZRATOhAEC9VWvTodromx_R65mO2F8IxyNNFtlIF2rsFtfdQi2pbY12fplKfNZh",
            "widthPx": 4048,
            "heightPx": 3036,
            "authorAttributions": [
              {
                "displayName": "John Hayne",
                "uri": "//maps.google.com/maps/contrib/107762529086617450118",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWPvGMsGxjbWhaD-b_a3XFcAZDHOoEk9Kbot9QplaMWef6j=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/photos/AcJnMuGbvkWIKHGT28Qkj-APw5kfqFMp7rDi6sYmgKKIqikiG7R0b5UwMI2OrjYSqjHpw3Y0iFBEKKU0NbVf5MUZXSUcCL1BlP8K7rVgcLie1-9oTdWFLTMamCw0-T7ruCQYboyAdnQfsw_P80IHCdXTR8_MZkIg4PvOAtOI",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Adam Deutsch",
                "uri": "//maps.google.com/maps/contrib/102251706085878833123",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWRsKW-Wwc4YC2HOvp0oa6asP1uP7ZfVta7HoNA7QK_-Ds=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/photos/AcJnMuFAuHQ5p3E_fXm-5428Brk0aTsEQF1NXEcQu6RouItUIzmtzI-Z0aejW9eXQ3yuncnWUSL_AeQ-wkdqjKnPxC8ZkDhhPhuITN4jJ3ebdFzjPFqsIamfYhzU1X9kbSMIK5M-F98N-o9uDSNLpE6a6-uwtkfYECLUZqrr",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Liat Shomrat",
                "uri": "//maps.google.com/maps/contrib/101954265623884309228",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUBtim0JHCD2e1LHshHDt6aOwvZc6lTPcVoCLZIscSgN4ZN=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/photos/AcJnMuFkKdsaSnukBQ3gc3h6oY1Aw_5W3ak3MrUQrmwZixGix_6DSheN7LBJ5WvS_uB9JtDEW3OIryqH8KVfZg0ncv7wDKpt2trvdS8L1yGa4_d9YQQ2c5wYX50RO01MvZeBLVvmfQcUiBvg1R4rETK9zGI-t2eVjQWUD3pS",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Adam Deutsch",
                "uri": "//maps.google.com/maps/contrib/102251706085878833123",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWRsKW-Wwc4YC2HOvp0oa6asP1uP7ZfVta7HoNA7QK_-Ds=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/photos/AcJnMuH5D_mYhKbuG4UIZSoc0pg3BLuobmVjcPqYK6-FM0YINOVf_ssRI-ry8_lZ5rHeMnmk8HWEt8Zly0xbkjAD7sU5vS1f21zVMb_gEJ-87Il2a1BuiKjw_kMexhzURVShcpzcCbnnzzryhUBEDjFhqHCU03Qrm5Bnegtw",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Qasem",
                "uri": "//maps.google.com/maps/contrib/115791047721451894570",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWUmpNvGVx9KEj7CzWYBXXznwcfKkcGPcoiiSot_zy-ATg=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/photos/AcJnMuGitoeKEaxFoEF6idQuIfmjCslak5MLcEKSE70aRmyEW17Tey2FMguINMKj60PAcoKu0XnHZg_SXZLilXxP1c7zIBM9VSlOaY-Q6bOgK8_Bjrap2w5vg1mg55Hh6bjshL0Dpn5X85l6-dJiQPhcDs7X9on5tmUAxUz1",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "DP Steyn",
                "uri": "//maps.google.com/maps/contrib/108562783738835265122",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXqptcmBpkkjiQprSf1AYOUu27QdAF47V5phqaHywQilyLt=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/photos/AcJnMuE5vNYkRlpUxtmqaPSocLpdHRSCo6Lu1FaCPjiJxYJ6QTUl2-dyyXAOecPui3U27LAhD29Eq1BwNz7aCOFoz-TA6oy53GHmqz-DzmpMfAcK7oKPbJyiy0vlXwj2q09NDFVGeyVbHTn260QctmKb44veMm6Jes0k9BF8",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Adam Deutsch",
                "uri": "//maps.google.com/maps/contrib/102251706085878833123",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWRsKW-Wwc4YC2HOvp0oa6asP1uP7ZfVta7HoNA7QK_-Ds=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/photos/AcJnMuHcKbp_Hl054g9uBFoHTWOtjH_lYmjydgx2scQ9xnm1q2lC0vV4uypTvBtBEryN5r_6D-X2cONyHe8-qgjyqozMO_LxUBz9qwWOUgbTKfzZmm-OplRiIZ4hyILiKKkyfLOdHS4j2yZt8Dndsd9oE7XUaer8Vg4ZEgVA",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Negaresh Navid",
                "uri": "//maps.google.com/maps/contrib/108703806413822740397",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWZnPeQJJIcaWrVkqDr679G-EcBxMy3S0SH7IEz5fFoWg=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJtfAvHXohWksRJN0L5cQLyZ4/photos/AcJnMuGksYDY4iqGECDx7dZrSQX8UVTYAWv2DtzQ9vUghnDwk5hmrkn72kNtBPyytB2JmyNQNKkHs1t5H6CrZQNGpKE1Nhf8md0r8g1igZvINxKgZJkbCYobJkCq7fiV_O5rZLVceOop0_Crjb7_QcW-S-NOf8zcRe9izTsm",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Negaresh Navid",
                "uri": "//maps.google.com/maps/contrib/108703806413822740397",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWZnPeQJJIcaWrVkqDr679G-EcBxMy3S0SH7IEz5fFoWg=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0",
        "id": "ChIJEznLupKLWUsRgnoIwOq0Gd0",
        "types": [
          "grocery_store",
          "pharmacy",
          "bakery",
          "health",
          "store",
          "point_of_interest",
          "food",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 876-2451",
        "internationalPhoneNumber": "+1 902-876-2451",
        "formattedAddress": "40 Hogan Ct, Bedford, NS B4A 0H4, Canada",
        "addressComponents": [
          {
            "longText": "40",
            "shortText": "40",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Hogan Court",
            "shortText": "Hogan Ct",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Kearney Lake",
            "shortText": "Kearney Lake",
            "types": [
              "sublocality_level_1",
              "sublocality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Bedford",
            "shortText": "Bedford",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B4A 0H4",
            "shortText": "B4A 0H4",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRM8W5+QP",
          "compoundCode": "M8W5+QP Bedford, NS, Canada"
        },
        "location": {
          "latitude": 44.696892,
          "longitude": -63.690728
        },
        "viewport": {
          "low": {
            "latitude": 44.6953438197085,
            "longitude": -63.692520830291507
          },
          "high": {
            "latitude": 44.6980417802915,
            "longitude": -63.689822869708493
          }
        },
        "rating": 4.3,
        "googleMapsUri": "https://maps.google.com/?cid=15931964077136968322",
        "websiteUri": "https://www.atlanticsuperstore.ca/store-locator/details/2552?utm_source=G&utm_medium=LPM&utm_campaign=Loblaws",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 22,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: 7:00 AM – 10:00 PM",
            "Sunday: 8:00 AM – 10:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e40 Hogan Ct\u003c/span\u003e, \u003cspan class=\"locality\"\u003eBedford\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB4A 0H4\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 380,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/shoppingcart_pinlet",
        "iconBackgroundColor": "#4B96F3",
        "displayName": {
          "text": "Bedford West Superstore",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Grocery Store",
          "languageCode": "en-US"
        },
        "delivery": true,
        "curbsidePickup": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: Closed",
            "Sunday: 8:00 AM – 10:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "grocery_store",
        "shortFormattedAddress": "40 Hogan Ct, Bedford",
        "reviews": [
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/reviews/ChZDSUhNMG9nS0VJQ0FnSURweHViMElBEAE",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 1,
            "text": {
              "text": "Top shelves completely overstocked - accident and lawsuit waiting to happen. Clearly staff aren’t concerned about safety. Glass jars, heavy cartons just waiting to fall on someone.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Top shelves completely overstocked - accident and lawsuit waiting to happen. Clearly staff aren’t concerned about safety. Glass jars, heavy cartons just waiting to fall on someone.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "sarahst223",
              "uri": "https://www.google.com/maps/contrib/105431572890274200660/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjXh02la4EgAreiHzBVrtiE6Lo0aQQSfr0yyYDO8AedfZA=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-08-20T23:46:17Z"
          },
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/reviews/ChZDSUhNMG9nS0VJQ0FnSURwdU5qeVhnEAE",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 5,
            "text": {
              "text": "This is a great superstore. Staff have always been friendly and even put up with us having to return the same TV we tried to buy 3 times in one day, not their fault, each one had some kind of damage you could only see once setup and turned on and they kept letting us exchange until we had a perfect one. Kudos to them for their patience.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "This is a great superstore. Staff have always been friendly and even put up with us having to return the same TV we tried to buy 3 times in one day, not their fault, each one had some kind of damage you could only see once setup and turned on and they kept letting us exchange until we had a perfect one. Kudos to them for their patience.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "andow rannl",
              "uri": "https://www.google.com/maps/contrib/113583324781034020112/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocIPJjZMj5diQ9y0gfGzQgYv2EIYiPZg0R0jCjIixbNp=s128-c0x00000000-cc-rp-mo-ba3"
            },
            "publishTime": "2023-08-15T19:32:56Z"
          },
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/reviews/ChZDSUhNMG9nS0VJQ0FnSUNaMW83eEJ3EAE",
            "relativePublishTimeDescription": "a month ago",
            "rating": 5,
            "text": {
              "text": "Absolutely incredible customer service provided to me by Aly Hanafi last night. I was greeted with a warm welcoming smile from this handsome gentlemen who proceeded to take my large and complex order with care and precision. He was fast and exceptionally intricate as he assembled my 79$ order of macaroni salad and chicken tenders. An incredible asset to this store !",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Absolutely incredible customer service provided to me by Aly Hanafi last night. I was greeted with a warm welcoming smile from this handsome gentlemen who proceeded to take my large and complex order with care and precision. He was fast and exceptionally intricate as he assembled my 79$ order of macaroni salad and chicken tenders. An incredible asset to this store !",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Abdullah A",
              "uri": "https://www.google.com/maps/contrib/102959983556382389622/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjUuudbNkTdDHuaE4aphinVnLL-eM09NxZB4UXeuVnKbKg=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-09-10T03:14:41Z"
          },
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/reviews/ChZDSUhNMG9nS0VJQ0FnSUNad1lpa0dREAE",
            "relativePublishTimeDescription": "a month ago",
            "rating": 1,
            "text": {
              "text": "Prices are insane and go up on a regular basis. Items will regularly double in price over the course of a few months or weeks.\n\nThey hire police officers to intimidate shoppers, and prevent carts from leaving the store without being unlocked by an employee. Generally this creeps extremely close to illegal activity, especially for people with mobility issues.\n\nIn general, I would only recommend shopping at Superstore if you are a fan of feeling unsafe.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Prices are insane and go up on a regular basis. Items will regularly double in price over the course of a few months or weeks.\n\nThey hire police officers to intimidate shoppers, and prevent carts from leaving the store without being unlocked by an employee. Generally this creeps extremely close to illegal activity, especially for people with mobility issues.\n\nIn general, I would only recommend shopping at Superstore if you are a fan of feeling unsafe.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Cosmo Emmerson",
              "uri": "https://www.google.com/maps/contrib/104010187423688458794/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjXWIt__9E4_8PgQkaAsoPRxUx2u4AlaX2rc94Crd7JFcudu=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-09-11T19:26:21Z"
          },
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/reviews/ChZDSUhNMG9nS0VJQ0FnSURwOXJYd2J3EAE",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 2,
            "text": {
              "text": "With the cost of groceries so high. It’s lovely to go into this store and every package of lettuce you pick up is rotten. 7 bags of romaine hearts all rotten. I will definitely be doing everything in my power not to get veggies their again",
              "languageCode": "en"
            },
            "originalText": {
              "text": "With the cost of groceries so high. It’s lovely to go into this store and every package of lettuce you pick up is rotten. 7 bags of romaine hearts all rotten. I will definitely be doing everything in my power not to get veggies their again",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Lorrie Sutton",
              "uri": "https://www.google.com/maps/contrib/112166652404882156252/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocJFLzef90D_jJCUTFGh4sNZTVPACmnLdYEj1FCulgN7=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-08-21T21:02:12Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/photos/AcJnMuHQhlwtqijRsS3i2hf3OsVDvD0s_5IrY1qYVUvXFZRwVQp93Swv6jfiNR5fw1usHa2Ud5XN8WxEKncj6gu9Jnhv7JRLnOtSFoAKifrq3UqXlVfJ65U72MnKC31IbMgI2OuRwV6loJVQSiLh5FD8NrYcGsnAY_aVFUh3",
            "widthPx": 3648,
            "heightPx": 2736,
            "authorAttributions": [
              {
                "displayName": "Elle Sing",
                "uri": "//maps.google.com/maps/contrib/102023181985879600485",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUzSXeoHQjm2Axdk7i-eO2yJrZD6twx2TCOP15jCb4cR5v0=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/photos/AcJnMuEwCzOdVaiilAf0hAdY1BRkQ_77FDDy3zeOHFmJnMllVMp_fKt4oTMo1ZTvaQDAiLJwX5ww7HgelQ1fyFD0gvMfwo4adBFQOABlCzAmZ7a13PadIwC6VJrophU1Yz31QbzTp266EaZ-l8tx-BzrWqb7zSdXUSZyMgLY",
            "widthPx": 4032,
            "heightPx": 1816,
            "authorAttributions": [
              {
                "displayName": "Chaminda Gamage",
                "uri": "//maps.google.com/maps/contrib/113496810004566178472",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWf8Ulf9G1pvEuH_FNWoA0v4m78211zGsQ416hX8slsxB7w=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/photos/AcJnMuHKbFUlZ6c_5dpyVeZr-6GFXovVYobZd6NGgbEmOzlbJjbHvsA9hjUBp3Rn_c3B_u55jJF7pUC9Kc2XHZib2gSCdZsPS1_Vnp-ebRKnlEM_NOCaAJ4cI_widRzOY9BWsIWSyliHoOb3TEaWkqKkNissVKwvAO3XNXWo",
            "widthPx": 2268,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Kevin Holland",
                "uri": "//maps.google.com/maps/contrib/111035876501565896205",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVOoCgq5wgiu6k921BRmbJJYv0cpGQVJQtM4rjcmHnjEvta=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/photos/AcJnMuE9Lqj7blvC7R7ROjzXI5KLcAsKzOxgG5BxyiN9sLSd-thIsdsIvxz238Xg1nL-E3ifT6veIV8VB--f49FCqJcXhd7l6nn4HQ2xxJRRQb_a5uPR8I3L9x-1YQuguuWw-Dd9fiaK9Px9FJrPcFl2Ogdwftz0GfgYUYRF",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Raj Tharun",
                "uri": "//maps.google.com/maps/contrib/104810985152237882345",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXsT2mMCb_Dvmb0qDISPHCjGWE00-Fb-f3sVGEHaG2LO0l-=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/photos/AcJnMuGLjfDQ70zTiXDFzPRSzhSckJquhd91DB7QIQu95d7k2MtdL7YDz0MIK9g3J5JgoBKfZcOlOhaNR3Oxlin_KrFo43Cd0-vJmX02Ilpq8EgByNVyQbXHPpD3UgAW683kZkLPgKONAege94iQBIrw2eBZPSuBFhHcCkBM",
            "widthPx": 3717,
            "heightPx": 1520,
            "authorAttributions": [
              {
                "displayName": "Chaminda Gamage",
                "uri": "//maps.google.com/maps/contrib/113496810004566178472",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWf8Ulf9G1pvEuH_FNWoA0v4m78211zGsQ416hX8slsxB7w=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/photos/AcJnMuEj5fNlxfi30ARMG0dFKmTXWbULhzEg0L4TgbSMRcxaFr6vgXy3k6BUWVND3dElIw49kUhsdVWPJR3KyaaHaL9u-3WUqWvav45xNTQtBxXP-Arig_t0w9aT-fRORRXA6-AMlP6jN8jpPhzKIAHJK5ZnHvHvwjquGVk",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "CELSO NISHIMURA",
                "uri": "//maps.google.com/maps/contrib/109499447610917492447",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocKrGe2uuyGv3cjv5fGPSm8f7AKILg_1QUNP4HDrVJs=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/photos/AcJnMuHu0WeqLE1tEtxuuLmiMOf6o7KHZDlY4FGrOw79q0zn1bBfDMTbta7QZqiIU1SUd1bYPS3Q2hnzXPdzADChLPJke0JUAh_1GFCeFVWxVc_HBCcUGgWCO7l77S4JcJE2WL_kALAwJKY8AlZF89BAwTHrPftOlSSqpl51",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Raj Tharun",
                "uri": "//maps.google.com/maps/contrib/104810985152237882345",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXsT2mMCb_Dvmb0qDISPHCjGWE00-Fb-f3sVGEHaG2LO0l-=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/photos/AcJnMuHUEEYCZ9UogIkr9QLCB5mPoGo1DxpRr8smptRyjs-NYzWWa-RWzOLiT0JQcbG-o57wKYNWc3iuOLtGbM3I9W18dVamo2Msc2DjKikVw5RE_wuy9FZ7ibnJPxXyPTO2WPdWxM8maExIsy4UNhSTcy7T9GnNeRZ31FsP",
            "widthPx": 3056,
            "heightPx": 3056,
            "authorAttributions": [
              {
                "displayName": "S Bak",
                "uri": "//maps.google.com/maps/contrib/111202788437405761863",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocI-x_JzyKRIGp9mnPAX42JdH0BkG-CqUF-ASHxj92mA=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/photos/AcJnMuFQk1KcoZZaBNx9nObqgbtz0hP7cp3QvfTiPNGAT1Ut4jUjV_5XlsBwei4Djymft1BZPnqzTRTy4k7XkZblZoYvvGxkBbwufWss8Fw0DCG1mSntkzk96_KD-O_bd-3umJAh_Htz4OhPJbG4F5JZs6T8r0tYXnjMJdTm",
            "widthPx": 3024,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Raj Tharun",
                "uri": "//maps.google.com/maps/contrib/104810985152237882345",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXsT2mMCb_Dvmb0qDISPHCjGWE00-Fb-f3sVGEHaG2LO0l-=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJEznLupKLWUsRgnoIwOq0Gd0/photos/AcJnMuFEaGZnVKeZ-7X8iGk7NML3hWM_KxPXNV5QjAPfcNYSPVrgFalmQuGydjNRFXj2B7SQv0g_T3MB22DqOJVdDX3IfLoOXeen76xDyFHeKKTkgZuZ4uCdVliYJ1iQsnGLTF4GYhUbm2kgnQgA997eSvx4uW7upzWjbYVU",
            "widthPx": 1288,
            "heightPx": 2640,
            "authorAttributions": [
              {
                "displayName": "Michelle Melanson",
                "uri": "//maps.google.com/maps/contrib/113287866314205255433",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXZe1RVW77YmvCiVPuh1qAJQV4_T6007bH0W8Tivmx5TEw=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk",
        "id": "ChIJ0wT4B1whWksRlgWxrBYnMnk",
        "types": [
          "pharmacy",
          "health",
          "store",
          "point_of_interest",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 464-9644",
        "internationalPhoneNumber": "+1 902-464-9644",
        "formattedAddress": "118 Wyse Rd, Dartmouth, NS B3A 1N7, Canada",
        "addressComponents": [
          {
            "longText": "118",
            "shortText": "118",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Wyse Road",
            "shortText": "Wyse Rd",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Harbourview",
            "shortText": "Harbourview",
            "types": [
              "neighborhood",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Dartmouth",
            "shortText": "Dartmouth",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B3A 1N7",
            "shortText": "B3A 1N7",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRMCCF+H2",
          "compoundCode": "MCCF+H2 Dartmouth, NS, Canada"
        },
        "location": {
          "latitude": 44.671439,
          "longitude": -63.577474
        },
        "viewport": {
          "low": {
            "latitude": 44.670091419708491,
            "longitude": -63.578825330291508
          },
          "high": {
            "latitude": 44.672789380291491,
            "longitude": -63.576127369708495
          }
        },
        "rating": 3.7,
        "googleMapsUri": "https://maps.google.com/?cid=8733085605764859286",
        "websiteUri": "https://stores.shoppersdrugmart.ca/en/store/166/?utm_source=G&utm_medium=lpm&utm_campaign=LPM_SDM",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 22,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 10:00 PM",
            "Tuesday: 8:00 AM – 10:00 PM",
            "Wednesday: 8:00 AM – 10:00 PM",
            "Thursday: 8:00 AM – 10:00 PM",
            "Friday: 8:00 AM – 10:00 PM",
            "Saturday: 8:00 AM – 10:00 PM",
            "Sunday: 8:00 AM – 10:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e118 Wyse Rd\u003c/span\u003e, \u003cspan class=\"locality\"\u003eDartmouth\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB3A 1N7\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 90,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/pharmacy_pinlet",
        "iconBackgroundColor": "#F88181",
        "displayName": {
          "text": "Shoppers Drug Mart",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Pharmacy",
          "languageCode": "en-US"
        },
        "delivery": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              },
              "close": {
                "day": 0,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 10:00 PM",
            "Tuesday: 8:00 AM – 10:00 PM",
            "Wednesday: 8:00 AM – 10:00 PM",
            "Thursday: 8:00 AM – 10:00 PM",
            "Friday: 8:00 AM – 10:00 PM",
            "Saturday: 8:00 AM – 12:00 AM",
            "Sunday: 8:00 AM – 10:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "pharmacy",
        "shortFormattedAddress": "Parking lot, 118 Wyse Rd, Dartmouth",
        "reviews": [
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/reviews/ChdDSUhNMG9nS0VJQ0FnSUNabTktWHlnRRAB",
            "relativePublishTimeDescription": "a month ago",
            "rating": 5,
            "text": {
              "text": "Amazing service today!!! I’m without a gp and needed prescriptions refilled. Cindi at receptionist was absolutely lovely, professional and so helpful (not just with me but everyone who checked in) Michelle, the Pharmacist was just as amazing, very thorough and answered all my questions. I am so happy with my experience and would give them both 10 stars if I could. Thanks so much !",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Amazing service today!!! I’m without a gp and needed prescriptions refilled. Cindi at receptionist was absolutely lovely, professional and so helpful (not just with me but everyone who checked in) Michelle, the Pharmacist was just as amazing, very thorough and answered all my questions. I am so happy with my experience and would give them both 10 stars if I could. Thanks so much !",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Tanya Ramey",
              "uri": "https://www.google.com/maps/contrib/115192333823306093904/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocKGoTPhkmdZQwiq4RVp_icaDT-MZzbmDT7ALrpSpG-2=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-09-18T18:29:25Z"
          },
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/reviews/ChZDSUhNMG9nS0VJQ0FnSURwanVhd1h3EAE",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 1,
            "text": {
              "text": "Had a terrible experience with the wyse road shoppers pharmacy staff.  The pharmacy staff member could not have been more unfriendly. A course in empathy could go a long way. I had an appointment with a pharmacist scheduled for my daughter and was minutes late due to road traffic out of my control. The pharmacy staff simply said you missed your appointment too bad, didn’t care we were minutes late as she stated they had to have their lunch. I understand that breaks are important for staff members but better communication on the front end when booking an appointment would go a long way or finding an alternative to make it work would also be an alternative rather than a rude response and a terrible attitude. I will not support this business going forward.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Had a terrible experience with the wyse road shoppers pharmacy staff.  The pharmacy staff member could not have been more unfriendly. A course in empathy could go a long way. I had an appointment with a pharmacist scheduled for my daughter and was minutes late due to road traffic out of my control. The pharmacy staff simply said you missed your appointment too bad, didn’t care we were minutes late as she stated they had to have their lunch. I understand that breaks are important for staff members but better communication on the front end when booking an appointment would go a long way or finding an alternative to make it work would also be an alternative rather than a rude response and a terrible attitude. I will not support this business going forward.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Cynthia Peters",
              "uri": "https://www.google.com/maps/contrib/101226413570130886758/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjVkRqkkpCkZxDC7kFgj1_Ue39mgu--DcbSiiFf67aSq2g=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-08-22T00:34:33Z"
          },
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/reviews/ChZDSUhNMG9nS0VJQ0FnSURwZzVQV2ZnEAE",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 1,
            "text": {
              "text": "I switched last week from Walmart and so far the filled a prescription I didn't call in at a dose I don't take. Have not filled most important prescription yet. Have canceled it three times without telling me before I arrived to pick it up. Then today I was treated like a drug fiend when I expressed my frustration over this being the second time I've arrived and the third time I've attempted to fill it. Instead of showing any customer skills at all she treated me like I was irate and screaming. No, I'd like to know of I can have my medicine!! They are still holding my medication for no reason.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "I switched last week from Walmart and so far the filled a prescription I didn't call in at a dose I don't take. Have not filled most important prescription yet. Have canceled it three times without telling me before I arrived to pick it up. Then today I was treated like a drug fiend when I expressed my frustration over this being the second time I've arrived and the third time I've attempted to fill it. Instead of showing any customer skills at all she treated me like I was irate and screaming. No, I'd like to know of I can have my medicine!! They are still holding my medication for no reason.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Kathleen Porter",
              "uri": "https://www.google.com/maps/contrib/109726300137624639148/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocJAVl8alk-x-TQW8330Xhrgiziy_ukVjZyZ3rqzodGF=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-08-27T21:50:10Z"
          },
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/reviews/ChdDSUhNMG9nS0VJQ0FnSUNKOXNpRGhnRRAB",
            "relativePublishTimeDescription": "4 months ago",
            "rating": 5,
            "text": {
              "text": "I don't like this Shoppers Drug Mart for various reasons. But Kate @ the cosmetics counter has exceptional customer service skills and was very knowledgeable. I'm African NS and I needed a suitable sunscreen. Kate could relate to how some screens change your skin tone and explained the reason. We tried the tester, it was perfect  Thanks Kate",
              "languageCode": "en"
            },
            "originalText": {
              "text": "I don't like this Shoppers Drug Mart for various reasons. But Kate @ the cosmetics counter has exceptional customer service skills and was very knowledgeable. I'm African NS and I needed a suitable sunscreen. Kate could relate to how some screens change your skin tone and explained the reason. We tried the tester, it was perfect  Thanks Kate",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "K Gill",
              "uri": "https://www.google.com/maps/contrib/107229790848388989410/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocLOWwjCbkE5_A3CFVwHL2aJK04SWNxZ5MVc3ebGbGLV=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-06-27T01:17:27Z"
          },
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/reviews/ChdDSUhNMG9nS0VJQ0FnSURaOVlPZnhRRRAB",
            "relativePublishTimeDescription": "a month ago",
            "rating": 1,
            "text": {
              "text": "Posted hours on some piece of paper taped to the door show you close at 10pm when online shows 12am as well as the large sign on the building indicates a 12am closure... Would be nice to know your actual hours before arriving as this is typically my go-to spot for late night shopping.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Posted hours on some piece of paper taped to the door show you close at 10pm when online shows 12am as well as the large sign on the building indicates a 12am closure... Would be nice to know your actual hours before arriving as this is typically my go-to spot for late night shopping.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Samantha Sweeney",
              "uri": "https://www.google.com/maps/contrib/114632584931845223001/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjW2ZK0VImqz3ssnR5ykjLVy0Ew7y5XAMJgEc1dd4fR11R0=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-06T01:18:55Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/photos/AcJnMuHpi9PcsDNs6-0ZQ2DgBJ8Do_P6vO2NLMs2EmiQ3lbTc5-xphaxWWOBLpQJzf0ZYhEUf4fAjykTx32mr8XNpb7ysPYNc2gG5hoNcSgya0ZNmmFoJnGCcZyWsVWfoHso5R5dlwUV6Wbs25YtS2F9-RR2QWum7Jml9Jke",
            "widthPx": 2560,
            "heightPx": 1440,
            "authorAttributions": [
              {
                "displayName": "D. A. Cluett",
                "uri": "//maps.google.com/maps/contrib/114623816649865721240",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWYO8ISbPxbVAq_v1ozAH1m5bvbte39a9QeAcqnzA9jwA=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/photos/AcJnMuHJELGoSCt01ddFjedkS-8f49hOcw8MyYN_ldiGdumdxilDaeeQ2g-xvQFD7b8GiQAHK41ZYNtyPgaydsvBdqqXQBTj32A9eHItv35iV0-IvCEvlrefiHNmBeuOY7Jy33qjGs7tP-dHMOrnhZunP1bfvq2oVJBTyUQ5",
            "widthPx": 4032,
            "heightPx": 1960,
            "authorAttributions": [
              {
                "displayName": "David McDougall",
                "uri": "//maps.google.com/maps/contrib/104542781238889448685",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUaoY7D87g83ezDaIqjaJnRXfmt5e3eFsuYGHVxOC5Zhjk=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/photos/AcJnMuGOyRm5tFGzKugxw481-5RVUxVgO6Lcj6vBXd3NWfHcRvDzZRo71MjqOn3Su0z8XzFiEcT2qSvsgSTq8FDHLWh9LO4TgZt0iszH9lrSH9LAnn_YOP9-oBALU6Q6lKePjSX4PP1QEa3mr3LoS4WUVg2-q94nFUFxSGcz",
            "widthPx": 4000,
            "heightPx": 1824,
            "authorAttributions": [
              {
                "displayName": "Peter James",
                "uri": "//maps.google.com/maps/contrib/102746942079123621009",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXCJLCVzNdlBEDm-sVI5FGFDyEd7W0sN2QnIDripJG21eSw=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/photos/AcJnMuHM6QdVNQgKrQg1ccqFaSb8Kg5wf8vajA9p3xS0KPxePI8nQks-zfOQ6KTUvY2lZZLLJ_AgW262FwQf_O1qtYXJluL8Lu_mjIg9dudR9uY3V5soZh-G43dLTRHLEY2Z6BlGlJkwxN5pKRi2IYAThg5eqt_i2aYngeZh",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Dishant Nagpal",
                "uri": "//maps.google.com/maps/contrib/115133347626916928072",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjU0wv9vPpHru8WfJPgnnQGSqC0-q_dTjdfxi8nAmzMGxwbd=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/photos/AcJnMuFmI5gIqdYsF85iFCl99HoNOPS-r-zLELrEvQdXgWBnVP4FHFOI86QcPjUo_wkBz3lmVjvKID-oI_bexRwppmv-zcseVyaROnn2PPVxzhrUFgp1YxXEE8PZ9txz70SDNouCKQMZyvCFZviKViu44kfOPPaQTkVuGl-E",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Karthik Palem",
                "uri": "//maps.google.com/maps/contrib/112572573185682225808",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUIs1rWNluGuPhK_Q2OS3K2_BFqjtUi8mTX-Rpu9f7tYiCD=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/photos/AcJnMuEj7Tr1OGB0rEWO9KZB_8f1RH-BXt9Lf2ZgjhVLxX_Z3wowre818e7OiETXyt-YVGz2nTSGuvoFcuUfhHUXt5Ujcovcsc4_3h5zeHlFrDdHb6-4vBoFDG1Ki7qA4Ik5AFyLPmekSS7_aD6NgJw618IOFI_s7mmbqo7C",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Dishant Nagpal",
                "uri": "//maps.google.com/maps/contrib/115133347626916928072",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjU0wv9vPpHru8WfJPgnnQGSqC0-q_dTjdfxi8nAmzMGxwbd=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/photos/AcJnMuFdvPuTrrrUyXSOegrW1pbyepcKToIloBY76NvdVHwnNqMXC1LFuMoORVGSsSK2tjKtOYG5_E9XoYkxnRR77c4azi7I-7tVc8mVjjG4PZUl3YAb_BV1K9sTyTfgsMDLWx3r0z3W-vvOJ_JvaZZ2MOy46N_sryJXzX9o",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Karthik Palem",
                "uri": "//maps.google.com/maps/contrib/112572573185682225808",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUIs1rWNluGuPhK_Q2OS3K2_BFqjtUi8mTX-Rpu9f7tYiCD=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/photos/AcJnMuHly5vLMK63Q7rY7deEeuhV1-Ho6GxHHYbIjVnkmI6N8W--7Wxd2BVLpGPnJ1IbPmne0FNLcQCr2r21m2COXxhG1xyuRwwjn26jianKKrdoOoyWnIysaeF--7sKWXfhVXzOd4Rp-EXQrCEqpdSu7OJ5jUGsrNrisBKj",
            "widthPx": 2736,
            "heightPx": 3648,
            "authorAttributions": [
              {
                "displayName": "Theawakeningself",
                "uri": "//maps.google.com/maps/contrib/101306272672549922180",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUHavtoS8EhnDLeDHgH3Rej0aeKr9ZXSG9GmOFRlVUYkQ=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/photos/AcJnMuEYDR65hGDUxHxCoAk6s75u4oFkjb8Buu5RPiKGvEN01ca7epnKlAWcTv-b1QF9fN827aaqQpFbkdPowpgQd6T8NBrabIfSwwHxZgQ9s4qcjLiBEw7l3Zm5De-_padLk5wOA8Q-5y69eTgUlyoGwxYhJJ8OiZR0HWi3",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Karthik Palem",
                "uri": "//maps.google.com/maps/contrib/112572573185682225808",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUIs1rWNluGuPhK_Q2OS3K2_BFqjtUi8mTX-Rpu9f7tYiCD=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ0wT4B1whWksRlgWxrBYnMnk/photos/AcJnMuEctcOxWCzYTv35aHUEq7n4vR699tftUtYYfYmmqDy_lAu7HeVVl1tXGm_1QVVyOklQQ6ijyQXz7jvJU3EVMZ8S-COfeidHwGxQNcooTAng3SdRl_aim3bEb9r4x8itN0qd_29zWP0YOh0SqtbJSGz__WToGNzKoK4H",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Dishant Nagpal",
                "uri": "//maps.google.com/maps/contrib/115133347626916928072",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjU0wv9vPpHru8WfJPgnnQGSqC0-q_dTjdfxi8nAmzMGxwbd=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE",
        "id": "ChIJw00pRqQhWksRNhNNrMvUPmE",
        "types": [
          "pharmacy",
          "health",
          "store",
          "point_of_interest",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 443-6084",
        "internationalPhoneNumber": "+1 902-443-6084",
        "formattedAddress": "3430 Joseph Howe Dr, Halifax, NS B3L 4H7, Canada",
        "addressComponents": [
          {
            "longText": "3430",
            "shortText": "3430",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Joseph Howe Drive",
            "shortText": "Joseph Howe Dr",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Fairview",
            "shortText": "Fairview",
            "types": [
              "neighborhood",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax",
            "shortText": "Halifax",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B3L 4H7",
            "shortText": "B3L 4H7",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRM939+PJ",
          "compoundCode": "M939+PJ Halifax, NS, Canada"
        },
        "location": {
          "latitude": 44.654365999999996,
          "longitude": -63.630953999999996
        },
        "viewport": {
          "low": {
            "latitude": 44.652718919708505,
            "longitude": -63.631891580291494
          },
          "high": {
            "latitude": 44.655416880291504,
            "longitude": -63.629193619708488
          }
        },
        "rating": 3.5,
        "googleMapsUri": "https://maps.google.com/?cid=7007272041469252406",
        "websiteUri": "https://stores.shoppersdrugmart.ca/en/store/138/?utm_source=G&utm_medium=lpm&utm_campaign=LPM_SDM",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 0,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 12:00 AM",
            "Tuesday: 8:00 AM – 12:00 AM",
            "Wednesday: 8:00 AM – 12:00 AM",
            "Thursday: 8:00 AM – 12:00 AM",
            "Friday: 8:00 AM – 12:00 AM",
            "Saturday: 8:00 AM – 12:00 AM",
            "Sunday: 8:00 AM – 12:00 AM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e3430 Joseph Howe Dr\u003c/span\u003e, \u003cspan class=\"locality\"\u003eHalifax\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB3L 4H7\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 94,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/pharmacy_pinlet",
        "iconBackgroundColor": "#F88181",
        "displayName": {
          "text": "Shoppers Drug Mart",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Pharmacy",
          "languageCode": "en-US"
        },
        "delivery": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 1,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 23,
                "minute": 59,
                "truncated": true,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 3,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 4,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 5,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 6,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              },
              "close": {
                "day": 0,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 12:00 AM",
            "Tuesday: 8:00 AM – 12:00 AM",
            "Wednesday: 8:00 AM – 12:00 AM",
            "Thursday: 8:00 AM – 12:00 AM",
            "Friday: 8:00 AM – 12:00 AM",
            "Saturday: 8:00 AM – 12:00 AM",
            "Sunday: 8:00 AM – 12:00 AM"
          ]
        },
        "primaryType": "pharmacy",
        "shortFormattedAddress": "3430 Joseph Howe Dr, Halifax",
        "reviews": [
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/reviews/ChZDSUhNMG9nS0VJQ0FnSURaNHByRFl3EAE",
            "relativePublishTimeDescription": "a month ago",
            "rating": 1,
            "text": {
              "text": "I hate leaving reviews like this, but I’m a little baffled by the experience I had yesterday considering the condition of my throat…\n\nI booked an appointment with a pharmacist to have a strep throat swab because my throat was incredibly swollen. The pharmacist refused to do a strep swab because I “wasn’t high enough on the pain scale” for one. I kept asking him if he could please do it anyway because I felt sure that I had strep throat again, and the swelling I’m experiencing is scaring me. I can barely swallow.\n\nHe kept saying no and explaining that I had to be on a higher pain scale to have the swab, and brought me to the isle where the ibuprofen was to show me which one to take - and sent me home telling me to just take that for the swelling…\n\nI booked another appointment with a pharmacist at the Guardian in Larry Uteck for this morning because I knew I needed a second opinion. The lady was amazing. She was blown away by how swollen my throat was, and did the swab right away. I CAME BACK POSITIVE FOR STREP THROAT, and am waiting here for my penicillin now.\n\nPeople, book the Guardian for these appointments if you want more attentiveness and care. That swab would have taken him MAYBE 10 minutes to do…",
              "languageCode": "en"
            },
            "originalText": {
              "text": "I hate leaving reviews like this, but I’m a little baffled by the experience I had yesterday considering the condition of my throat…\n\nI booked an appointment with a pharmacist to have a strep throat swab because my throat was incredibly swollen. The pharmacist refused to do a strep swab because I “wasn’t high enough on the pain scale” for one. I kept asking him if he could please do it anyway because I felt sure that I had strep throat again, and the swelling I’m experiencing is scaring me. I can barely swallow.\n\nHe kept saying no and explaining that I had to be on a higher pain scale to have the swab, and brought me to the isle where the ibuprofen was to show me which one to take - and sent me home telling me to just take that for the swelling…\n\nI booked another appointment with a pharmacist at the Guardian in Larry Uteck for this morning because I knew I needed a second opinion. The lady was amazing. She was blown away by how swollen my throat was, and did the swab right away. I CAME BACK POSITIVE FOR STREP THROAT, and am waiting here for my penicillin now.\n\nPeople, book the Guardian for these appointments if you want more attentiveness and care. That swab would have taken him MAYBE 10 minutes to do…",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Andrea",
              "uri": "https://www.google.com/maps/contrib/104592146194720122328/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjVTGPXwrUcTOHgbAOlrjbPkwK2hhSjey9AP67kKaoVpE3A=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-09-27T13:21:39Z"
          },
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/reviews/ChdDSUhNMG9nS0VJQ0FnSURwLTVyMWpBRRAB",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 1,
            "text": {
              "text": "I was told I could go pick up my medication at 8:30pm. I went there at 9:00 p.m. and they told me they didn't have it and the only got four tablets. I asked them if we could transfer to a different shoppers so that I could get them all that night and they did. My phone was dead so I requested them to get in touch with the other shoppers that they transferred it to to see when I can go there to my medication. The girl told me she has no time for it even though it's your responsibility to get my medication to me when you told me you are going to be able to, I insisted and asked her to do it as a favor. Pretty sure she didn't reach out because of course my medication is not something you take seriously and came back to tell me they will have it ready by 10:30 p.m. So I went to the shoppers that it was transferred to around 11:30pm and they told me there's no way they can have it completed before the next morning. You guys have to be the lowest of the low humankind has to offer to mess with people's medication like that, shameless you all are.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "I was told I could go pick up my medication at 8:30pm. I went there at 9:00 p.m. and they told me they didn't have it and the only got four tablets. I asked them if we could transfer to a different shoppers so that I could get them all that night and they did. My phone was dead so I requested them to get in touch with the other shoppers that they transferred it to to see when I can go there to my medication. The girl told me she has no time for it even though it's your responsibility to get my medication to me when you told me you are going to be able to, I insisted and asked her to do it as a favor. Pretty sure she didn't reach out because of course my medication is not something you take seriously and came back to tell me they will have it ready by 10:30 p.m. So I went to the shoppers that it was transferred to around 11:30pm and they told me there's no way they can have it completed before the next morning. You guys have to be the lowest of the low humankind has to offer to mess with people's medication like that, shameless you all are.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Tanveer",
              "uri": "https://www.google.com/maps/contrib/114028531151716343425/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocL1XrKK3BPBzLEEtXz7qQpKtpYD9JLnKTl6E98PZwzW=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-08-30T03:06:59Z"
          },
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/reviews/ChdDSUhNMG9nS0VJQ0FnSUNwcU1XUXZ3RRAB",
            "relativePublishTimeDescription": "3 months ago",
            "rating": 1,
            "text": {
              "text": "Worst store. You shelves are full, because you don't have cashiers! I've seen people waiting for cashiers, and left with produce. I call for cashiers few times, no one came. Good luck selling staff! You not paying us to work for you like a cashiers!",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Worst store. You shelves are full, because you don't have cashiers! I've seen people waiting for cashiers, and left with produce. I call for cashiers few times, no one came. Good luck selling staff! You not paying us to work for you like a cashiers!",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Ruth C",
              "uri": "https://www.google.com/maps/contrib/108983229251625956979/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocJXVEAcGQvevDynqG0thAg-z_mXJO1hhrfQo2fJJyaR=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-07-27T19:34:02Z"
          },
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/reviews/ChdDSUhNMG9nS0VJQ0FnSURoaWQyeG53RRAB",
            "relativePublishTimeDescription": "8 months ago",
            "rating": 1,
            "text": {
              "text": "If this website would have negative review, I would give them. I went to this store today to purchase lipstick that was on sale. When I went to pay for this, the cashier her name is \"Laura\" said \"no, it is not on sale'. So, she asked to pay the real price even though the lipstick was on sale. I didn't argue about it but store guys is not going to take benefit by doing fraud with customers or by lying. I would give this store -100000 rank. Do not trust on them and I am not going again to this store. Please save your money and be careful with all shoppers's store liars.\nThanks",
              "languageCode": "en"
            },
            "originalText": {
              "text": "If this website would have negative review, I would give them. I went to this store today to purchase lipstick that was on sale. When I went to pay for this, the cashier her name is \"Laura\" said \"no, it is not on sale'. So, she asked to pay the real price even though the lipstick was on sale. I didn't argue about it but store guys is not going to take benefit by doing fraud with customers or by lying. I would give this store -100000 rank. Do not trust on them and I am not going again to this store. Please save your money and be careful with all shoppers's store liars.\nThanks",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Ruby Ruby",
              "uri": "https://www.google.com/maps/contrib/107052358158188520200/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocItt8MyJdY6tffIqwYuOwcFBVdAjfEUIctCtGviaYzq=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-03-11T20:49:42Z"
          },
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/reviews/ChZDSUhNMG9nS0VJQ0FnSURCMHAtdkNnEAE",
            "relativePublishTimeDescription": "9 months ago",
            "rating": 5,
            "text": {
              "text": "This review is for the pharmacy (I don't shop the store).\nThe pharmacists were very helpful when I was trying to make sense of the prescribed products for seborrheic dermatitis, as well as the condition itself. I was getting really frustrated trying to deal with it beforehand, and knew nothing about it. They helped provide some clarity and I really appreciated that. 👍🏼",
              "languageCode": "en"
            },
            "originalText": {
              "text": "This review is for the pharmacy (I don't shop the store).\nThe pharmacists were very helpful when I was trying to make sense of the prescribed products for seborrheic dermatitis, as well as the condition itself. I was getting really frustrated trying to deal with it beforehand, and knew nothing about it. They helped provide some clarity and I really appreciated that. 👍🏼",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Kenny C",
              "uri": "https://www.google.com/maps/contrib/100960211559928472991/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjVQ_2kPBtyW4AoWaVC0IyPcWq5shWSbW1rHY0Pp05McrkE=s128-c0x00000000-cc-rp-mo-ba3"
            },
            "publishTime": "2023-01-15T20:54:32Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/photos/AcJnMuGbgcu5Uv4QZlgOQRLSTVl_B1AjdTdaz-kDztMeryhGFOKY_Lj2aoP5fX9kjiHOAL4kV-7HbMkK8EXweAkaqDVEQ6OqtD-SjS0kpaMlibiL2buJHBQI-dd-TssEpCYlsxBejUkDQAgVutwMiVThUrK3Mn-LHj8DxZNx",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "John Hayne",
                "uri": "//maps.google.com/maps/contrib/107762529086617450118",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWPvGMsGxjbWhaD-b_a3XFcAZDHOoEk9Kbot9QplaMWef6j=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/photos/AcJnMuHmjHNRdrt6S8Y3wZ0WzcnOHHtQq0F-Bi6Id4As1KMAVA6u-sLAEAOQmsECEYDFAk8tqERc2v-n_uGZTLgRqHSkQQArCshxutla3H556QtP9CSn_GVi7jvW88j6pDZ4droEbRXDO_X_9LVOVFBwa6eBXb7FUF69-9Tr",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "John Hayne",
                "uri": "//maps.google.com/maps/contrib/107762529086617450118",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWPvGMsGxjbWhaD-b_a3XFcAZDHOoEk9Kbot9QplaMWef6j=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/photos/AcJnMuF4EOjNbrGDQGO4h8_zVD_U4wRJXj1Yxa8tt9dMWlkh-dQkqh0j0vtFonSZ8ys7ecf0QPMz7LFg4MQQgyBNQ-hFRSTqm9wNwKWPqu8L0P8YKTrEFhxhwRxghRpjFFKk20xAkElX0YijIDZBrTLRoKlrFWFJMwjb0b1-",
            "widthPx": 2552,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Apollo Lemmon",
                "uri": "//maps.google.com/maps/contrib/106034621886036830913",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVJuO7V6alZgqmcvjb9mMbngFDcjGTZqrdjuB1ZRhLV70jr=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/photos/AcJnMuFYY3IbvUigRX0YiYoF0IX3Ztd2KJfhgnphHUKRz-7lby7n-PG6GvejlKp-OksUse1cPrG0Swha78m-AqGZpU2e3YOi6kT0FRaBt_g8ZiB96jQxe7YArUG50MYpfoXTLCBVOntqLYiAXsY599DJT6ansb_LsrjPguKD",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "John Hayne",
                "uri": "//maps.google.com/maps/contrib/107762529086617450118",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWPvGMsGxjbWhaD-b_a3XFcAZDHOoEk9Kbot9QplaMWef6j=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/photos/AcJnMuGfyrvyQAv1DTMLHaSD7bmAQRouyLUheuHEiqtrQC-i4OXyvA90_KOmbMTtMM48v3XSw8wQ9JdGzk7Hz1uLOI1SZyCXPr2lFSkStOlzYgdyxw5OfrvlWoCVYXZBVEliZ6hz47CgFQLHIEDAe6orb3erCubvUj1BGH4j",
            "widthPx": 2048,
            "heightPx": 1536,
            "authorAttributions": [
              {
                "displayName": "Katie Enman",
                "uri": "//maps.google.com/maps/contrib/104516873125101031192",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXv4hUfQe7UfKInzN5Nz1KXijjWRMhGX0nA50F4cjquYys=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/photos/AcJnMuEcWNFn76wiXpFm_HEOPs4fOH0ZiIN8NNBNzVkro3MkEGNfeuOthnNT3Mp5ahlPcpKoWQqbRVS3TzL0UeH6pXmI5Zl31EKNl7GcHzvDHjgPaq3CdDpB_Mih1Y5sjJiay84UeStLJmGDwNd5o9binbcZDfLRFKOfoUtI",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "John Hayne",
                "uri": "//maps.google.com/maps/contrib/107762529086617450118",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWPvGMsGxjbWhaD-b_a3XFcAZDHOoEk9Kbot9QplaMWef6j=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/photos/AcJnMuFRJWa0xiuHII3MiZqv2pp-nU4hhb8Embe4FWVFCX3Kf9C9P893oT73aRQOLwhPMQalRT9xKro9OuQLBHO_4Bn3PP7WRB7RbiH0zFycIq6nZfJ-MoDDt_ISS3fyGl3vXXYS99EqIDb89LywxnUBIAw5O83Y4zAnaCJm",
            "widthPx": 2236,
            "heightPx": 2236,
            "authorAttributions": [
              {
                "displayName": "Brett Bowness",
                "uri": "//maps.google.com/maps/contrib/107717555452508761000",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWZzei24FfzP-4uWqfbSHS4ZV_S5ZKSABN_sp5NwwEkZQ=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/photos/AcJnMuGCBNkmx4cJgGreP1cjYbgyJ0LX9CxfewTuNVRXUC9FI0BssEk8oN9Q5WnwNohWLDOjJYBW0JkW2nEJL-fRNFXJdwF9_3Inac--gHyDP3MZ30AtwoaIEcgheCFeoLilvD_ZEEwJc6WyPvby2Mez9KiPDpa1QTKFZ9L2",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "John Hayne",
                "uri": "//maps.google.com/maps/contrib/107762529086617450118",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWPvGMsGxjbWhaD-b_a3XFcAZDHOoEk9Kbot9QplaMWef6j=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/photos/AcJnMuGoEBR0UoysNZE2PNq6MhKzNk4zSiBbBrmdGREiF-bFqMbwKVBXTNRH8Ys1kRudd8cOKjbw43nULdqtQAYBTnTEVsLjHCRlxLQKWga2HlzHWEo-Tj7NhyyFMoeNzNemGdiSrPvADgkkZFvE0gQm7fBIpujCQbeeXmz4",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Romario",
                "uri": "//maps.google.com/maps/contrib/105072460609818964967",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUvJYp6XQ9XHek80fLO0h3Xk_ysb3mPNlVqUo3r03vKtw=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJw00pRqQhWksRNhNNrMvUPmE/photos/AcJnMuHVYko_URL1ls356Y4XugTvEwCXLZhDm_m1-Kep0Zx1KZsUSxQrz5gQQiragOtu-Y_Hl2Vmcf_SEMqx_8ojzPJ5lRpJMB2ZFAWFym5tiB0-ewsv017hCtTlgsSMoyr8k7_TdXLx9-qc_OlbKk1XgTpq8IH-fu0mQXq0",
            "widthPx": 4160,
            "heightPx": 3088,
            "authorAttributions": [
              {
                "displayName": "Steve Silva",
                "uri": "//maps.google.com/maps/contrib/106277363556882631723",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVJQ0a2K0dCMUBp72JzJu9eNhepg6Mmuyxf1JswNKb1gjEc=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJrZtgvTciWksR9bPZ9QTSrAU",
        "id": "ChIJrZtgvTciWksR9bPZ9QTSrAU",
        "types": [
          "pharmacy",
          "health",
          "store",
          "point_of_interest",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 421-1683",
        "internationalPhoneNumber": "+1 902-421-1683",
        "formattedAddress": "5595 Fenwick St, Halifax, NS B3H 4M2, Canada",
        "addressComponents": [
          {
            "longText": "5595",
            "shortText": "5595",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Fenwick Street",
            "shortText": "Fenwick St",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "South End",
            "shortText": "South End",
            "types": [
              "neighborhood",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax",
            "shortText": "Halifax",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B3H 4M2",
            "shortText": "B3H 4M2",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRJCQG+76",
          "compoundCode": "JCQG+76 Halifax, NS, Canada"
        },
        "location": {
          "latitude": 44.638225,
          "longitude": -63.574394
        },
        "viewport": {
          "low": {
            "latitude": 44.63678286970849,
            "longitude": -63.5756418802915
          },
          "high": {
            "latitude": 44.63948083029149,
            "longitude": -63.572943919708493
          }
        },
        "rating": 3.8,
        "googleMapsUri": "https://maps.google.com/?cid=408932584930259957",
        "websiteUri": "https://stores.shoppersdrugmart.ca/en/store/133/?utm_source=G&utm_medium=lpm&utm_campaign=LPM_SDM",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 10,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 18,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 9,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 21,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 9,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 21,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 9,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 21,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 9,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 21,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 9,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 21,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 9,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 18,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 9:00 AM – 9:00 PM",
            "Tuesday: 9:00 AM – 9:00 PM",
            "Wednesday: 9:00 AM – 9:00 PM",
            "Thursday: 9:00 AM – 9:00 PM",
            "Friday: 9:00 AM – 9:00 PM",
            "Saturday: 9:00 AM – 6:00 PM",
            "Sunday: 10:00 AM – 6:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e5595 Fenwick St\u003c/span\u003e, \u003cspan class=\"locality\"\u003eHalifax\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB3H 4M2\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 44,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/pharmacy_pinlet",
        "iconBackgroundColor": "#F88181",
        "displayName": {
          "text": "Shoppers Drug Mart",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Pharmacy",
          "languageCode": "en-US"
        },
        "delivery": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 10,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 18,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 9,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 21,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 9,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 21,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 9,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 21,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 9,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 21,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 9,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 21,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 12,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              },
              "close": {
                "day": 6,
                "hour": 17,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 9:00 AM – 9:00 PM",
            "Tuesday: 9:00 AM – 9:00 PM",
            "Wednesday: 9:00 AM – 9:00 PM",
            "Thursday: 9:00 AM – 9:00 PM",
            "Friday: 9:00 AM – 9:00 PM",
            "Saturday: 12:00 – 5:00 PM",
            "Sunday: 10:00 AM – 6:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "pharmacy",
        "shortFormattedAddress": "5595 Fenwick St, Halifax",
        "reviews": [
          {
            "name": "places/ChIJrZtgvTciWksR9bPZ9QTSrAU/reviews/ChZDSUhNMG9nS0VJQ0FnSUNab0pEbkFREAE",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 5,
            "text": {
              "text": "A relatively small branch of Shoppers Drug Mart with all the essential items for everyday use. They sell the public transportation tickets here as well.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "A relatively small branch of Shoppers Drug Mart with all the essential items for everyday use. They sell the public transportation tickets here as well.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Reza Sattarzadeh Nowbari",
              "uri": "https://www.google.com/maps/contrib/100615538772769699069/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjW7D1yBxRCfArwbOr3_ielXMKnTg7Q8NEzSYH-5wh_EKg=s128-c0x00000000-cc-rp-mo-ba6"
            },
            "publishTime": "2023-09-01T23:02:11Z"
          },
          {
            "name": "places/ChIJrZtgvTciWksR9bPZ9QTSrAU/reviews/ChdDSUhNMG9nS0VJQ0FnSUQ1NnVTRmdRRRAB",
            "relativePublishTimeDescription": "2 weeks ago",
            "rating": 1,
            "text": {
              "text": "The most unhelpful pharmacist I’ve ever met! I thought I would switch to this location because it’s closer to my house. I will stay with my current location. It’s less convient but at least their knowledgeably and have customer service skills. Fire this woman or you’ll lose more customers I’m sure",
              "languageCode": "en"
            },
            "originalText": {
              "text": "The most unhelpful pharmacist I’ve ever met! I thought I would switch to this location because it’s closer to my house. I will stay with my current location. It’s less convient but at least their knowledgeably and have customer service skills. Fire this woman or you’ll lose more customers I’m sure",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "O P",
              "uri": "https://www.google.com/maps/contrib/106843086324344449221/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocIljNt2yqtj2MQgdOsrgb2BL2HPb9kkNYZuLT97wOm7=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-22T20:53:20Z"
          },
          {
            "name": "places/ChIJrZtgvTciWksR9bPZ9QTSrAU/reviews/ChdDSUhNMG9nS0VJQ0FnSURwajVMTjlBRRAB",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 5,
            "text": {
              "text": "Colton, the Canada Post Office Manager at this Shoppers location is a rockstar! 5 star customer service all around. It was a pleasure meeting him and such an amazing way to start my day. Thanks Colton!!!",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Colton, the Canada Post Office Manager at this Shoppers location is a rockstar! 5 star customer service all around. It was a pleasure meeting him and such an amazing way to start my day. Thanks Colton!!!",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Richard Jones",
              "uri": "https://www.google.com/maps/contrib/100022341012935138943/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjX-zaA4NuDUriHhqzEsqa0mwIZD0WUNj6opuOzlimqESZB6=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-08-31T12:32:26Z"
          },
          {
            "name": "places/ChIJrZtgvTciWksR9bPZ9QTSrAU/reviews/ChZDSUhNMG9nS0VJQ0FnSURoemJhZElREAE",
            "relativePublishTimeDescription": "7 months ago",
            "rating": 4,
            "text": {
              "text": "I've been using this pharmacy for almost ten years. The staff are knowledgeable and courteous. However, there have been at least two instances when my doctor faxed my prescription refills and when I went to retrieve them the next day, they hadn't been filled. This hasn't occurred in approximately one year.\n\nI also wish that this location had better hours, at least aligning it with the Sobeys on Queen St which is easily accessible across the street via a pathway.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "I've been using this pharmacy for almost ten years. The staff are knowledgeable and courteous. However, there have been at least two instances when my doctor faxed my prescription refills and when I went to retrieve them the next day, they hadn't been filled. This hasn't occurred in approximately one year.\n\nI also wish that this location had better hours, at least aligning it with the Sobeys on Queen St which is easily accessible across the street via a pathway.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Mark L'Ecuyer",
              "uri": "https://www.google.com/maps/contrib/114200388159878798299/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocLetWsqxzN8SZ6rgZWapryHnOXy5YJN8ENka_8ladco=s128-c0x00000000-cc-rp-mo-ba4"
            },
            "publishTime": "2023-03-14T20:00:16Z"
          },
          {
            "name": "places/ChIJrZtgvTciWksR9bPZ9QTSrAU/reviews/ChZDSUhNMG9nS0VJQ0FnSUNKLTVXTldBEAE",
            "relativePublishTimeDescription": "4 months ago",
            "rating": 5,
            "text": {
              "text": "I had to pick up 3 large boxes from the post office and Colton went above and beyond to help me take and load them into my car. 10/10 customer service!!",
              "languageCode": "en"
            },
            "originalText": {
              "text": "I had to pick up 3 large boxes from the post office and Colton went above and beyond to help me take and load them into my car. 10/10 customer service!!",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Archan Kakadekar",
              "uri": "https://www.google.com/maps/contrib/115279427755330068281/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocLzIclddv8_F66Xuw9SatF3iZ5Xfc8I_kCqOiaMW1vySA=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-07-05T23:06:48Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJrZtgvTciWksR9bPZ9QTSrAU/photos/AcJnMuG-SF7B51EsTvjSzb2_jRR-uJNyeOEUrADjLlMw94Lu2gq8LIMRpSTaCdXFblX4FLw1Mrk_gaoRmdVZP4kZGDVIrSzIWCCpoFkWzDAKyS0c0NfsUYOth18NAHIFs_x73LoSok8xhrdFIw9ZnAwtDeE0tgDeKU7A1vU5",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Balagopal Asokan",
                "uri": "//maps.google.com/maps/contrib/104311725384805889358",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUBuFWcIuoKeGNznF9RsM5A4SQGm4bzrHAoK1i7NbZqNjU=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJrZtgvTciWksR9bPZ9QTSrAU/photos/AcJnMuGb0vMQRA9_q2fG9rXgftSZSI8PodSC7gYvpLFdQIY7CUvq4tKXzBD-u9pOyoDTS58AfEEnWNVwVmy21cPzu17MZqcw4t4BlksAlB7mksAmU0jEYNcVTHlai5GyFeC81oHra4RQ68e656OwoF3sF4mwUiuoBvt_Hsa6",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "DP Steyn",
                "uri": "//maps.google.com/maps/contrib/108562783738835265122",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXqptcmBpkkjiQprSf1AYOUu27QdAF47V5phqaHywQilyLt=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJrZtgvTciWksR9bPZ9QTSrAU/photos/AcJnMuETPIqbgOcBdl_6WLT8I4bi2FS4lC52AcYXmXwLhb5Ia7-77AjFIK8-tAgS266DY0CL8LvK5v5S5Vq00q-kb-E_5L61DHK95ajf9X0hRRK0XMR3r-MyISS70DSNq_h2UgnO-zuNAnrrVuLHFfiizslUfBAkusGF7WBc",
            "widthPx": 4000,
            "heightPx": 3000,
            "authorAttributions": [
              {
                "displayName": "Reza Sattarzadeh Nowbari",
                "uri": "//maps.google.com/maps/contrib/100615538772769699069",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjW7D1yBxRCfArwbOr3_ielXMKnTg7Q8NEzSYH-5wh_EKg=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJrZtgvTciWksR9bPZ9QTSrAU/photos/AcJnMuGHtNOmbA9H3rGBKbGdSZfGuRTCFZ_WTyB6fOdhvL1_yIFN29yPgghykMmkZlClAiZmFxkuWbcI2xT2kVzuTqoV8v7ghV0avsNOVyCBrp4eQrvxT6n5Nm_9fgd4OEDyy8ptKgBIlNZeNtwd7Mb8LPlb-seNOG6MYAVI",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Shoppers Drug Mart",
                "uri": "//maps.google.com/maps/contrib/107903041817173895417",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWA2n-Gten3WFjaJmVqHrwZj7PzoSQ9RIf-AFEmySnnAz4=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJrZtgvTciWksR9bPZ9QTSrAU/photos/AcJnMuEKpnysHrAPhe0E_-U8PT6r7Z3ziMMml0xLqeg4bugz73_D5srPBK8vMIH1NL8oL2hEBZxiEikafldbInvH1KmR_0H-PIbnJPwdL1xLgaVkM77NV9rOR7mZke4JIZF5pb_L4cSapFlFpAwygB4At6fW9VnicSd0kCG0",
            "widthPx": 3000,
            "heightPx": 4000,
            "authorAttributions": [
              {
                "displayName": "Reza Sattarzadeh Nowbari",
                "uri": "//maps.google.com/maps/contrib/100615538772769699069",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjW7D1yBxRCfArwbOr3_ielXMKnTg7Q8NEzSYH-5wh_EKg=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJrZtgvTciWksR9bPZ9QTSrAU/photos/AcJnMuEa8gMibS8FKR-egL6f2ChLIiqUTY6CI0zd1gIZQMldsH9OxdhlxRcqr0_tKdMpuNL8751fbCajuncVVSuATPu04gEsxQQiRHgV7_RmP8iHjixmS-VEWuGLO5o75-5CZMCs17JPwtmz1QJOEoIZzjjPul_R3Rp0DHxI",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Shoppers Drug Mart",
                "uri": "//maps.google.com/maps/contrib/107903041817173895417",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWA2n-Gten3WFjaJmVqHrwZj7PzoSQ9RIf-AFEmySnnAz4=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJrZtgvTciWksR9bPZ9QTSrAU/photos/AcJnMuGsZLgsp3CHcYmKOa1cVTEQIISGCGLCMT-_RDQTzmioSxFZjVtZPtnQZNXnOvlU5aiqzHAyBzXgsSwXbD-Ih9DA8MuQ735lC9iCjSQGswc16DKJsSJaLTiCZKUy8rcVaoOwkdbnJsncH-Gh-GJxppBCK7IvEyIGkHRZ",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Shoppers Drug Mart",
                "uri": "//maps.google.com/maps/contrib/107903041817173895417",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWA2n-Gten3WFjaJmVqHrwZj7PzoSQ9RIf-AFEmySnnAz4=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ",
        "id": "ChIJv_Nmx6kYWksRTUCrL0JNEzQ",
        "types": [
          "pharmacy",
          "health",
          "store",
          "point_of_interest",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 477-1210",
        "internationalPhoneNumber": "+1 902-477-1210",
        "formattedAddress": "315 Herring Cove Rd, Halifax, NS B3R 1V5, Canada",
        "addressComponents": [
          {
            "longText": "315",
            "shortText": "315",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Herring Cove Road",
            "shortText": "Herring Cove Rd",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Spryfield",
            "shortText": "Spryfield",
            "types": [
              "sublocality_level_1",
              "sublocality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax",
            "shortText": "Halifax",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B3R 1V5",
            "shortText": "B3R 1V5",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRJ98M+4M",
          "compoundCode": "J98M+4M Halifax, NS, Canada"
        },
        "location": {
          "latitude": 44.615337,
          "longitude": -63.615819200000004
        },
        "viewport": {
          "low": {
            "latitude": 44.613808769708491,
            "longitude": -63.617090030291507
          },
          "high": {
            "latitude": 44.616506730291491,
            "longitude": -63.614392069708494
          }
        },
        "rating": 2.9,
        "googleMapsUri": "https://maps.google.com/?cid=3752427861192687693",
        "websiteUri": "https://stores.shoppersdrugmart.ca/en/store/134/?utm_source=G&utm_medium=lpm&utm_campaign=LPM_SDM",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 0,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 0,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 12:00 AM",
            "Tuesday: 8:00 AM – 12:00 AM",
            "Wednesday: 8:00 AM – 12:00 AM",
            "Thursday: 8:00 AM – 12:00 AM",
            "Friday: 8:00 AM – 12:00 AM",
            "Saturday: 8:00 AM – 12:00 AM",
            "Sunday: 8:00 AM – 12:00 AM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e315 Herring Cove Rd\u003c/span\u003e, \u003cspan class=\"locality\"\u003eHalifax\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB3R 1V5\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 61,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/pharmacy_pinlet",
        "iconBackgroundColor": "#F88181",
        "displayName": {
          "text": "Shoppers Drug Mart",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Pharmacy",
          "languageCode": "en-US"
        },
        "delivery": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 1,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 23,
                "minute": 59,
                "truncated": true,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 3,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 4,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 5,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 6,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              },
              "close": {
                "day": 0,
                "hour": 0,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 12:00 AM",
            "Tuesday: 8:00 AM – 12:00 AM",
            "Wednesday: 8:00 AM – 12:00 AM",
            "Thursday: 8:00 AM – 12:00 AM",
            "Friday: 8:00 AM – 12:00 AM",
            "Saturday: 8:00 AM – 12:00 AM",
            "Sunday: 8:00 AM – 12:00 AM"
          ]
        },
        "primaryType": "pharmacy",
        "shortFormattedAddress": "315 Herring Cove Rd, Halifax",
        "reviews": [
          {
            "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ/reviews/ChdDSUhNMG9nS0VJQ0FnSURKaDlqU2p3RRAB",
            "relativePublishTimeDescription": "3 months ago",
            "rating": 1,
            "text": {
              "text": "They call you to day your prescription is ready and when you get there they haven’t start to fill the containers, they plus is really har to get someone in the pharmacy",
              "languageCode": "en"
            },
            "originalText": {
              "text": "They call you to day your prescription is ready and when you get there they haven’t start to fill the containers, they plus is really har to get someone in the pharmacy",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Fabiola Corona",
              "uri": "https://www.google.com/maps/contrib/106522663316804922537/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocKQPbThCyHcuYjwUIiswnB1bOa8zJhK3AHWWH2LT_xx=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-07-23T21:42:44Z"
          },
          {
            "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ/reviews/ChdDSUhNMG9nS0VJQ0FnSUNLdWJHR2tBRRAB",
            "relativePublishTimeDescription": "a month ago",
            "rating": 2,
            "text": {
              "text": "Has gone downhill! Prescriptions are rarely ready when they're supposed to be, or delivered (This in no way, is the the fault of the delivery driver, he's their points.)\nDuring sales, the item is often not there and there is a small limit, on rain checks!\nAlso, be wary of buying anything, especially electronics. If there's anything wrong with it, there is a no refund policy. (and the prices are overly high, to begin with)  You're stuck with it. No longer a good shopping experience. The prescriptions are getting better but, notices still come to pick them up, when they aren't ready, or days after they've  already been picked up.\nIf you have serious health issues, that require medications to be on time and available,  this is not the drugstore to use.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Has gone downhill! Prescriptions are rarely ready when they're supposed to be, or delivered (This in no way, is the the fault of the delivery driver, he's their points.)\nDuring sales, the item is often not there and there is a small limit, on rain checks!\nAlso, be wary of buying anything, especially electronics. If there's anything wrong with it, there is a no refund policy. (and the prices are overly high, to begin with)  You're stuck with it. No longer a good shopping experience. The prescriptions are getting better but, notices still come to pick them up, when they aren't ready, or days after they've  already been picked up.\nIf you have serious health issues, that require medications to be on time and available,  this is not the drugstore to use.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Judy Rhyno",
              "uri": "https://www.google.com/maps/contrib/109861792626946108848/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocKT3MyR33Y9AZEcGl1nFDQdHWU4yNWfMSDnTvx3eWOE=s128-c0x00000000-cc-rp-mo-ba5"
            },
            "publishTime": "2023-09-12T14:54:55Z"
          },
          {
            "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ/reviews/ChdDSUhNMG9nS0VJQ0FnSURwdjRiNjJBRRAB",
            "relativePublishTimeDescription": "2 months ago",
            "rating": 1,
            "text": {
              "text": "There is no way to get someone on the phone from the pharmacy department. I wait on hold untill I get hung up on ! Awful and when I told them in person they look at me crazy",
              "languageCode": "en"
            },
            "originalText": {
              "text": "There is no way to get someone on the phone from the pharmacy department. I wait on hold untill I get hung up on ! Awful and when I told them in person they look at me crazy",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Max Hody",
              "uri": "https://www.google.com/maps/contrib/116479960913987883435/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjWzMzF5OrPTfbcfHPpxTFROKJYP1Cvi-AnrbNdtb1h4YmY=s128-c0x00000000-cc-rp-mo-ba3"
            },
            "publishTime": "2023-09-01T11:08:26Z"
          },
          {
            "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ/reviews/ChZDSUhNMG9nS0VJQ0FnSUMtXzZLdWF3EAE",
            "relativePublishTimeDescription": "11 months ago",
            "rating": 1,
            "text": {
              "text": "By far the absolute worst. The pharmacy can never have the prescription ready on time ( it took them days to have my prescription ready and finally gave a time of 130 PM and still wasn’t ready at 6PM. ) they texted me a few times stating my prescription was ready to pick up, only to show up to be told it hasn’t been started. KC is most unhelpful. He is rude and unprofessional. He will purposely make you wait for bringing up concerns. Do not recommend",
              "languageCode": "en"
            },
            "originalText": {
              "text": "By far the absolute worst. The pharmacy can never have the prescription ready on time ( it took them days to have my prescription ready and finally gave a time of 130 PM and still wasn’t ready at 6PM. ) they texted me a few times stating my prescription was ready to pick up, only to show up to be told it hasn’t been started. KC is most unhelpful. He is rude and unprofessional. He will purposely make you wait for bringing up concerns. Do not recommend",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Jessica Arseneault",
              "uri": "https://www.google.com/maps/contrib/104766724188223080905/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjW7xiR4TmbV3oPqrs5IE2sQoMYAJOfyXbZyqCNKl9aD4oU=s128-c0x00000000-cc-rp-mo-ba2"
            },
            "publishTime": "2022-11-17T21:11:25Z"
          },
          {
            "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ/reviews/ChdDSUhNMG9nS0VJQ0FnSUNSdi1USnR3RRAB",
            "relativePublishTimeDescription": "6 months ago",
            "rating": 1,
            "text": {
              "text": "Worst drug store ever.  It takes days to get prescriptions. They tell you it will be ready at a certain time and you go in and it's still not ready.  Right now I have been on hold for the pharmacist for 30 minutes and holding.  Going to move all my prescriptions to another drug store.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Worst drug store ever.  It takes days to get prescriptions. They tell you it will be ready at a certain time and you go in and it's still not ready.  Right now I have been on hold for the pharmacist for 30 minutes and holding.  Going to move all my prescriptions to another drug store.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "richard halifax",
              "uri": "https://www.google.com/maps/contrib/108085376274459572639/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocIPaX0AgQgcydd0gXmUFOmTKN990gg4X4vFBeDNaJrK=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-04-14T11:55:44Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ/photos/AcJnMuE2Kl-ow4nob4dcKz43fUFJ6dnrg7FBPDo7-9rzDTU4MPFR7XfLTA8ifXjJsgT0XEEUFJ7Iz16vv1XCChjX4E4074YCrRg2xbhOygNF5l6z_Ea2w0RlpHV5R5SWaPgK4J33osVXs8XgKAIICXfvZtgmIMCCoLZNe52W",
            "widthPx": 4025,
            "heightPx": 2366,
            "authorAttributions": [
              {
                "displayName": "Jason Michael",
                "uri": "//maps.google.com/maps/contrib/110459525320892059720",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUN9OszsHwhZsCGD78wzk8DtIjfcaI33kF53PPKPn8EYKV5=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ/photos/AcJnMuECb5NG8jZg7nPGjPnSaRO6uhhFxnXNoK4a9dPsc1gKk9wZKrDrSsjYS7HSZoMgDf2y0ft6oYQCEsnBJEMnCkir00ifYvJItp_mUQg4YdhAm998Gh0EoAOGcR_ssGQrSGgu3Fl73iWH0DEJG6Iwd0FT-fCQ77cJkK9j",
            "widthPx": 2268,
            "heightPx": 4032,
            "authorAttributions": [
              {
                "displayName": "Fabiola Corona",
                "uri": "//maps.google.com/maps/contrib/106522663316804922537",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocKQPbThCyHcuYjwUIiswnB1bOa8zJhK3AHWWH2LT_xx=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ/photos/AcJnMuE6hFkvdTbwRap-NUaLQij_AEb0z20WDeasDwW8u3LPJj1ursAEwL_try95EjXf6KjDBLOoyiHXKQ6nyVYF3L5WnPsHXqZ9tCpcpefiHu-p5Z8BIoBJiFDUGCDpWw4OHZvz3PnVMBinzlWVbuAXb3SUgd12hXOVpleE",
            "widthPx": 4032,
            "heightPx": 1960,
            "authorAttributions": [
              {
                "displayName": "Terri Smith-Fraser",
                "uri": "//maps.google.com/maps/contrib/108951814162914906046",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXyOWoW54NvZcYzInJ15JDjLMFhB3r7SKDLjYC2sgw-FxfB=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ/photos/AcJnMuGh_rSguERmK4dFg2m9qfCsmAzKILPZneGbj74dcZVwx4wmqUgfo8bHxQ6b6AyYpuoahpDYWosYCCeiahQMltoA-WlWL6XcdhaHUuZPOZnVJnGJsLq6QHn-xIX7TNn55pv509cqZazeTepqi2V1H0BaDe2of6UqzWnK",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Shoppers Drug Mart",
                "uri": "//maps.google.com/maps/contrib/104328176615211899684",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVGXulKsNvLOYWuwXmNrXmOTi_Xq4fYDHHroUghrO5DhYU=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ/photos/AcJnMuHh28GAuA9B3vZHHNPHc7ns_Tq3Qi-jqx1j_Fi187akUN2yJsPAcNilBC_wX2MGjFzBkuu1zA3_yTQ1SCS5ks3BaOvOgLevS9Seihgf-4zQ7jnhszJsTM2PAkTFIEG--k0bWyAgAHATjtIPhtPf9EaVxrYGfIWK3StC",
            "widthPx": 4608,
            "heightPx": 2592,
            "authorAttributions": [
              {
                "displayName": "mei mei Sing",
                "uri": "//maps.google.com/maps/contrib/107601656855533553582",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocKCZiC95jbQncGrs1H7Ce9RiG3nLccBB0b4HqUsy7ex=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ/photos/AcJnMuEe16z1TXG4UV0qIkGrBRIpjsECaMT43hSlcGbc5nsmCSY6bCNvaPE0YPrsu0LVHajDdeVc3kH0Z0PWt25TzJbRqiCm42TDHRAG3P7sGag8ohwnAnDMQ9BwBuvqrDBsT4GbDzjK0hX7zk5jtEealI2WKcnNoYKHO9L7",
            "widthPx": 4032,
            "heightPx": 1960,
            "authorAttributions": [
              {
                "displayName": "Terri Smith-Fraser",
                "uri": "//maps.google.com/maps/contrib/108951814162914906046",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXyOWoW54NvZcYzInJ15JDjLMFhB3r7SKDLjYC2sgw-FxfB=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ/photos/AcJnMuFAb2Z4b19fyWJgZKgUIBAmSfWVKLsOywFxQD8_WMPu8YyAEzFB8kroi7H57FyDfVtRUMRFqVqtXf8vx_a6wc13uijJtRLdmK3tUg2gETnB0SOai7AxiaFzULNgadhknQssKbCmf80HYVTx7PhuhKy7PLlYgESVT19u",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Shoppers Drug Mart",
                "uri": "//maps.google.com/maps/contrib/104328176615211899684",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVGXulKsNvLOYWuwXmNrXmOTi_Xq4fYDHHroUghrO5DhYU=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ/photos/AcJnMuH-l3qQA7Q3-dYlaAjhQI3Ke-jy-rj9l_eEaXDYw7Ro1gYNIcWt9GamDGcac1Cc-4CT72jTNyggRr6-nulgGkqDHa65ZPxx5O_NkGUqUUeqZ23wTePQH608COjzyGKfbcunRUoKp9AvnZiGOxtiUria3-i4knZubtha",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Shoppers Drug Mart",
                "uri": "//maps.google.com/maps/contrib/104328176615211899684",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVGXulKsNvLOYWuwXmNrXmOTi_Xq4fYDHHroUghrO5DhYU=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJv_Nmx6kYWksRTUCrL0JNEzQ/photos/AcJnMuGJrxFlfMV3vj8MkxMlHEnv_KH5lYLiJ0zLlh7N5vO9t6_3vhOoDzo2l5PzsuDZw0trQw-EIlCg9jgvtiaasyr9DGKvNQMsy9-NdBygg09rqEOeIz3bmpEhk4UPItpLdiuWo960NazE6Mu5Uzq3byWkUReX3Ell9Nq7",
            "widthPx": 4032,
            "heightPx": 1960,
            "authorAttributions": [
              {
                "displayName": "Terri Smith-Fraser",
                "uri": "//maps.google.com/maps/contrib/108951814162914906046",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXyOWoW54NvZcYzInJ15JDjLMFhB3r7SKDLjYC2sgw-FxfB=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc",
        "id": "ChIJ_2s95YMkWksR19AHB-jqkhc",
        "types": [
          "grocery_store",
          "pharmacy",
          "bakery",
          "health",
          "store",
          "point_of_interest",
          "food",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 462-4500",
        "internationalPhoneNumber": "+1 902-462-4500",
        "formattedAddress": "920 Cole Harbour Rd, Dartmouth, NS B2V 2J5, Canada",
        "addressComponents": [
          {
            "longText": "920",
            "shortText": "920",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Cole Harbour Road",
            "shortText": "Cole Harbour Rd",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Colby Village",
            "shortText": "Colby Village",
            "types": [
              "neighborhood",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Dartmouth",
            "shortText": "Dartmouth",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B2V 2J5",
            "shortText": "B2V 2J5",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRMG92+W9",
          "compoundCode": "MG92+W9 Dartmouth, NS, Canada"
        },
        "location": {
          "latitude": 44.669805,
          "longitude": -63.499083999999996
        },
        "viewport": {
          "low": {
            "latitude": 44.668727319708495,
            "longitude": -63.5000683802915
          },
          "high": {
            "latitude": 44.671425280291494,
            "longitude": -63.497370419708488
          }
        },
        "rating": 4.1,
        "googleMapsUri": "https://maps.google.com/?cid=1698678291743363287",
        "websiteUri": "https://www.atlanticsuperstore.ca/store-locator/details/0384?utm_source=G&utm_medium=LPM&utm_campaign=Loblaws",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 21,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 7,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 22,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: 7:00 AM – 10:00 PM",
            "Sunday: 8:00 AM – 9:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e920 Cole Harbour Rd\u003c/span\u003e, \u003cspan class=\"locality\"\u003eDartmouth\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB2V 2J5\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 644,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/shoppingcart_pinlet",
        "iconBackgroundColor": "#4B96F3",
        "displayName": {
          "text": "Atlantic Superstore Cole Harbour Road",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Grocery Store",
          "languageCode": "en-US"
        },
        "delivery": true,
        "curbsidePickup": true,
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 21,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 7,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 7:00 AM – 10:00 PM",
            "Tuesday: 7:00 AM – 10:00 PM",
            "Wednesday: 7:00 AM – 10:00 PM",
            "Thursday: 7:00 AM – 10:00 PM",
            "Friday: 7:00 AM – 10:00 PM",
            "Saturday: Closed",
            "Sunday: 8:00 AM – 9:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "grocery_store",
        "shortFormattedAddress": "920 Cole Harbour Rd, Dartmouth",
        "reviews": [
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/reviews/ChdDSUhNMG9nS0VJQ0FnSUNacmVqTGhnRRAB",
            "relativePublishTimeDescription": "a month ago",
            "rating": 5,
            "text": {
              "text": "It's hard to give a Loblaws outlet any particular amount of credit these days, but for all the flaws in the current Canadian grocery landscape (especially those of Loblaws) I enjoy my local superstore. There are both longtime adult and more temporary teen workers and they are all pleasant and helpful every time we go. So for that reason, I will give my local superstore a good rating. I wouldn't go out of my way to visit other superstore locations in 2023 however.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "It's hard to give a Loblaws outlet any particular amount of credit these days, but for all the flaws in the current Canadian grocery landscape (especially those of Loblaws) I enjoy my local superstore. There are both longtime adult and more temporary teen workers and they are all pleasant and helpful every time we go. So for that reason, I will give my local superstore a good rating. I wouldn't go out of my way to visit other superstore locations in 2023 however.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Jessica Goreham-Penney",
              "uri": "https://www.google.com/maps/contrib/102969856840509913378/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjWH1o1wVcC1ftfIaLOsaKM0d-t7tQOvEGSJkEdtnnTV5f6H=s128-c0x00000000-cc-rp-mo-ba3"
            },
            "publishTime": "2023-09-15T16:52:16Z"
          },
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/reviews/ChdDSUhNMG9nS0VJQ0FnSUNaLXJUUmhRRRAB",
            "relativePublishTimeDescription": "a month ago",
            "rating": 2,
            "text": {
              "text": "love this place....like where can you get rotten vegetables, that hasn't sold ...repackaged in a shiny new bag..that's still rotten...here my friend...then I asked 3 separate people where the mafuckin salt was...guess what...none of them knew or were willing to help...great product knowledge here...awesome customer service 🖕🖕🖕🖕🖕🖕🖕 ...top score...7 fangers 😁🙃",
              "languageCode": "en"
            },
            "originalText": {
              "text": "love this place....like where can you get rotten vegetables, that hasn't sold ...repackaged in a shiny new bag..that's still rotten...here my friend...then I asked 3 separate people where the mafuckin salt was...guess what...none of them knew or were willing to help...great product knowledge here...awesome customer service 🖕🖕🖕🖕🖕🖕🖕 ...top score...7 fangers 😁🙃",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Rick Hemsworth",
              "uri": "https://www.google.com/maps/contrib/118047002900687347209/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocL1GvYWr6OR7rjnLPrciQbVsbOdVp-O1Fs9d6zX0yi2=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-09-09T04:46:54Z"
          },
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/reviews/ChZDSUhNMG9nS0VJQ0FnSUNKc096eU13EAE",
            "relativePublishTimeDescription": "4 months ago",
            "rating": 1,
            "text": {
              "text": "Ended up injuring myself on the new anti theft gates because they didn't open properly. Staff laughed and said \"sometimes they don't open properly\".\n\nRaising the price on items to lower them a week later and look like a sale, which is illegal in Canada, but obviously going unchecked.\n\nHearing staff bicker with each other over hours and pay, to the point where staff are crying on the floor during store hours. Carts often piled up in front of the exits because they're unstaffed.\n\nStaff sitting on the floor putting new expiry stickers over old expiry stickers.\n\nI dread this store.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Ended up injuring myself on the new anti theft gates because they didn't open properly. Staff laughed and said \"sometimes they don't open properly\".\n\nRaising the price on items to lower them a week later and look like a sale, which is illegal in Canada, but obviously going unchecked.\n\nHearing staff bicker with each other over hours and pay, to the point where staff are crying on the floor during store hours. Carts often piled up in front of the exits because they're unstaffed.\n\nStaff sitting on the floor putting new expiry stickers over old expiry stickers.\n\nI dread this store.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Barf Cat",
              "uri": "https://www.google.com/maps/contrib/102043351503545968961/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjVZpWSuR0MRB-n9Z3f0wclOA27AgKwmy4r1pWJN78Dgpg=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-06-19T10:17:23Z"
          },
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/reviews/ChZDSUhNMG9nS0VJQ0FnSUN4Nm8zb2NBEAE",
            "relativePublishTimeDescription": "5 months ago",
            "rating": 4,
            "text": {
              "text": "It’s a great superstore with nice employees, BUT my only complaint is that, twice now, there are two older ladies that watch and assist at self checkout but they literally hover over people’s shoulders and watch as if everyone checking out is going to try and steal. It’s a bit aggressive but otherwise, nice place to shop!",
              "languageCode": "en"
            },
            "originalText": {
              "text": "It’s a great superstore with nice employees, BUT my only complaint is that, twice now, there are two older ladies that watch and assist at self checkout but they literally hover over people’s shoulders and watch as if everyone checking out is going to try and steal. It’s a bit aggressive but otherwise, nice place to shop!",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Laura Maynard",
              "uri": "https://www.google.com/maps/contrib/115639550382390228968/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocIWFtLi5jJphWxqMnTI8VOA5xqPT_1ScF24VsjJFGf9=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-05-15T12:58:20Z"
          },
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/reviews/ChZDSUhNMG9nS0VJQ0FnSUNSdzRHb1V3EAE",
            "relativePublishTimeDescription": "7 months ago",
            "rating": 5,
            "text": {
              "text": "Love going here for groceries a smaller sized family friendly  store I like to say and everyone's nice. Never had any issues here in the 10 years I've shopped at this location. Self check outs make it easy if it's busy also 😊",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Love going here for groceries a smaller sized family friendly  store I like to say and everyone's nice. Never had any issues here in the 10 years I've shopped at this location. Self check outs make it easy if it's busy also 😊",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Dirk Taylor",
              "uri": "https://www.google.com/maps/contrib/114305866010275447637/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjUuJnIIhRhzyJeIN52SJQcMUJATorbEGeja9mfcD_1sqc4=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-04-09T11:55:14Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/photos/AcJnMuFWYywZVyJ1EnjIsjVLoDUVBGm85ot9xcQ0XMFp6CGXtjchU9JdtyT3XzrhSXRgvzWcx2P3ULNzd0lQ8m37MoPakfho8glv9_SFYv3sQdyD97CC7F87MB2j4udbXatl0BnZK2KuAbE7J63Xhm_zScXUQfPmrlMOFi_b",
            "widthPx": 4608,
            "heightPx": 2592,
            "authorAttributions": [
              {
                "displayName": "Sypher",
                "uri": "//maps.google.com/maps/contrib/115624367654203632582",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWpbMmqX42wR297IM_wbuw1IU1MdD17ravoVBpSy8G0y3A=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/photos/AcJnMuEZBBs8v8ZdRYpfHjthq7XGPdLiEk3GjryUuRYZ75FgmZ4UrGlgikposq_bc8CyeZiQMd_g82cnjWUHVpyArWb3-gZAE8a8jQROSyx6TR-RPZLZqMBmNJU3QiNXiPsM_55rgbFlVtv7SNFjw6rEPdbBAueAsC9-BNkt",
            "widthPx": 2340,
            "heightPx": 4160,
            "authorAttributions": [
              {
                "displayName": "Shelly Williams",
                "uri": "//maps.google.com/maps/contrib/108433545591674278776",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocJRJvnTtz6rCkyDpbR_Tm3kMtcWiCtBsCZk0sbVnmza=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/photos/AcJnMuFZRxtGAIQgaeKF2Ee-LKcnqFsRz-EWenM4DS85oReYxVSgh4CpTfTAPdPlILOBYA5no_ydWhGK0458aUtQ9TavAP7MX1NemNw95f069dmpzl_XOuvovRmKH0P9PJEHgXTwMkqUrkIEzgD4MhMO8biSD88rcQSX6USI",
            "widthPx": 5312,
            "heightPx": 2988,
            "authorAttributions": [
              {
                "displayName": "Brett Bowness",
                "uri": "//maps.google.com/maps/contrib/107717555452508761000",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWZzei24FfzP-4uWqfbSHS4ZV_S5ZKSABN_sp5NwwEkZQ=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/photos/AcJnMuGRvx6pX4f75nGve0dS5jq7rxNyyyagjPLjenucRdXFudiPFL6ngT2wqOKiDcTVNGwMktqiZVefnNysScjlTovdElUUyZfJLMp8a3ns7YK8HMbMpu7kOiLszhSQG47T5Psx6jvLLReTRO97RC19JY4VSShmJJ0KgZg5",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Atlantic Superstore Cole Harbour Road",
                "uri": "//maps.google.com/maps/contrib/114225225066282357961",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjV6l3bfbTmQSZzZ5xTyz_QA0NaNbFG2raIeo7cBznVQtCM=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/photos/AcJnMuHppeXuvFZX2vZ_7bA0_f_KF5Av20VXtxUR6up6v3NnooqzillR7AToBnV3KkyrCpUzJ33o0VmJ3eYxOQ7V--YF99bveSy5pT-w7NVoP-9n0jerOIpu4XmRNk8Y5ej6ZoIA1rMUKU909z0BIFqtHYLURqXQNgdFKJPy",
            "widthPx": 4000,
            "heightPx": 3000,
            "authorAttributions": [
              {
                "displayName": "Skep Tikal",
                "uri": "//maps.google.com/maps/contrib/114948189525315173107",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjV2ySbzcHZUVfgpb3HtaDX8_QXGnGk-K78xo5LbOzW2Z8Q=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/photos/AcJnMuEtQ0U5Sh_2BNLol-FCLcdfPTDCjuK1yWCdwsf4X2Onf74CI2yM7_TbdwJ6cO1tbFDn4550gA0eRY3s_X8wNcd8v-ZmoudqJI4QnjBADa1r1cG57itIQBAHmxtDXgVGCnvvBxgs_T5bSeRWYuL09yGyR8DxG87epQ-N",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Atlantic Superstore Cole Harbour Road",
                "uri": "//maps.google.com/maps/contrib/114225225066282357961",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjV6l3bfbTmQSZzZ5xTyz_QA0NaNbFG2raIeo7cBznVQtCM=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/photos/AcJnMuEsSuq5dT1KXFq18jd7VxalKlyGq8MqTgkduJ2L3mHk3rXhw2GhUWXWGgLbPScSYzqH4PKr7Jn-mDvEcVeR5auk9HX7ZPON4Z95PK877nKdh1GYgzlcM5aoHAxtzdHgXvvQZhrBcQQCwueuPfB_hdK_sBcJwLlms73q",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "Kyle Pyke",
                "uri": "//maps.google.com/maps/contrib/108920921868973430409",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocKbeMfgZxs6rXIRajOapgh1frq3vzEy22sinukc1ZJrRQ=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/photos/AcJnMuG9hVeK3bqFLLulNBZ61hVvJ4tjQam0cBZI6ZkRjd8yHa4jp-zrYnqhCGvFlNKhcRTWizp8frsfkXfsOddHEh_NAtUvODQwiPzFy9qGNMSjb-Ujww_Z5EaDY5l2FEbomL3SOq3bx94SjlAhYqfLOPYylUxXYED3Ba9O",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Atlantic Superstore Cole Harbour Road",
                "uri": "//maps.google.com/maps/contrib/114225225066282357961",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjV6l3bfbTmQSZzZ5xTyz_QA0NaNbFG2raIeo7cBznVQtCM=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/photos/AcJnMuHAcx11eexqb1aK6OTNyitjT2Ns_-M1QfLQP5yzG-uKOnnjXnFE8cnmaFouLhE7PthAeRaIsXYB1OiO8-E0_iPpWRZqj4nkez_tZwDz2KWsFNUEAhhMdY0SUkPEQfJpos1HbtUykcXbVQY0YQiy_k3M2FD44ojeLhsU",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Atlantic Superstore Cole Harbour Road",
                "uri": "//maps.google.com/maps/contrib/114225225066282357961",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjV6l3bfbTmQSZzZ5xTyz_QA0NaNbFG2raIeo7cBznVQtCM=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ_2s95YMkWksR19AHB-jqkhc/photos/AcJnMuFovmsQKiibLjJt49hEGDyicAEaiTNB-anA7IQk9UhFdi3OrflgK_jtZFSBu7JwTsxP-q0CuckWTnPiqJdYz37MNEZsAUGVY9E5jG_U_8L3I33dgNaXNgoAL0YMe-SAIqLVlAcTh1rPpIyUTarvSydCmujhZlN2giFR",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Atlantic Superstore Cole Harbour Road",
                "uri": "//maps.google.com/maps/contrib/114225225066282357961",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjV6l3bfbTmQSZzZ5xTyz_QA0NaNbFG2raIeo7cBznVQtCM=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ",
        "id": "ChIJ7UBlK5chWksRwO7yhxPXyIQ",
        "types": [
          "pharmacy",
          "health",
          "store",
          "point_of_interest",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 453-7750",
        "internationalPhoneNumber": "+1 902-453-7750",
        "formattedAddress": "6960 Mumford Rd Unit 0115, Halifax, NS B3L 4P1, Canada",
        "addressComponents": [
          {
            "longText": "Unit 0115",
            "shortText": "Unit 0115",
            "types": [
              "subpremise"
            ],
            "languageCode": "en"
          },
          {
            "longText": "6960",
            "shortText": "6960",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Mumford Road",
            "shortText": "Mumford Rd",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "West End",
            "shortText": "West End",
            "types": [
              "sublocality_level_1",
              "sublocality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax",
            "shortText": "Halifax",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B3L 4P1",
            "shortText": "B3L 4P1",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRJ9WJ+48",
          "compoundCode": "J9WJ+48 Halifax, NS, Canada"
        },
        "location": {
          "latitude": 44.64532,
          "longitude": -63.619232999999994
        },
        "viewport": {
          "low": {
            "latitude": 44.6440448197085,
            "longitude": -63.620525330291507
          },
          "high": {
            "latitude": 44.6467427802915,
            "longitude": -63.6178273697085
          }
        },
        "rating": 4,
        "googleMapsUri": "https://maps.google.com/?cid=9568133887233814208",
        "websiteUri": "https://stores.shoppersdrugmart.ca/en/store/2002/?utm_source=G&utm_medium=lpm&utm_campaign=LPM_SDM",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 22,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 10:00 PM",
            "Tuesday: 8:00 AM – 10:00 PM",
            "Wednesday: 8:00 AM – 10:00 PM",
            "Thursday: 8:00 AM – 10:00 PM",
            "Friday: 8:00 AM – 10:00 PM",
            "Saturday: 8:00 AM – 10:00 PM",
            "Sunday: 8:00 AM – 10:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e6960 Mumford Rd Unit 0115\u003c/span\u003e, \u003cspan class=\"locality\"\u003eHalifax\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB3L 4P1\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 38,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/pharmacy_pinlet",
        "iconBackgroundColor": "#F88181",
        "displayName": {
          "text": "Shoppers Drug Mart",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Pharmacy",
          "languageCode": "en-US"
        },
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 10,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              },
              "close": {
                "day": 6,
                "hour": 18,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 10:00 PM",
            "Tuesday: 8:00 AM – 10:00 PM",
            "Wednesday: 8:00 AM – 10:00 PM",
            "Thursday: 8:00 AM – 10:00 PM",
            "Friday: 8:00 AM – 10:00 PM",
            "Saturday: 10:00 AM – 6:00 PM",
            "Sunday: 8:00 AM – 10:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "pharmacy",
        "shortFormattedAddress": "6960 Mumford Rd Unit 0115, Halifax",
        "reviews": [
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/reviews/ChdDSUhNMG9nS0VJQ0FnSURKaThfcDZBRRAB",
            "relativePublishTimeDescription": "3 months ago",
            "rating": 1,
            "text": {
              "text": "If you want the rudest pharmacy, go to Shoppers on Mumford. Almost every time. Honestly, it’s like it pains them to serve you and they hate you for coming in! Really hit or miss there. I get that customer service is tough but… 🤷\u200d♀️ The cashiers are nice though! But the pharmacy, that’s another story.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "If you want the rudest pharmacy, go to Shoppers on Mumford. Almost every time. Honestly, it’s like it pains them to serve you and they hate you for coming in! Really hit or miss there. I get that customer service is tough but… 🤷\u200d♀️ The cashiers are nice though! But the pharmacy, that’s another story.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Monica Rai Dua",
              "uri": "https://www.google.com/maps/contrib/114605712654490640845/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjUhJBwqTWdKroPISDolpipNnP-bL7maLrdaWIRwSRKtBw=s128-c0x00000000-cc-rp-mo-ba2"
            },
            "publishTime": "2023-07-22T19:07:11Z"
          },
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/reviews/ChZDSUhNMG9nS0VJQ0FnSURSNnV5LURREAE",
            "relativePublishTimeDescription": "6 months ago",
            "rating": 5,
            "text": {
              "text": "I was gifted a concealer but forgot the brand. I went looking for it 3 times. Today after a 2 minute conversation a sales woman helped me find it! I said it was metallic, shaped like a L'Oreal concealer, and had a snowflake design. Boom she found it like that🫰",
              "languageCode": "en"
            },
            "originalText": {
              "text": "I was gifted a concealer but forgot the brand. I went looking for it 3 times. Today after a 2 minute conversation a sales woman helped me find it! I said it was metallic, shaped like a L'Oreal concealer, and had a snowflake design. Boom she found it like that🫰",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Kelly Mcdonah Mcdonah",
              "uri": "https://www.google.com/maps/contrib/112411723569157835809/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocJ4rpuAH0VSmJKiFPSvU0INl_AYf1tlO6wLf5CqXk9f=s128-c0x00000000-cc-rp-mo-ba3"
            },
            "publishTime": "2023-04-22T20:38:47Z"
          },
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/reviews/ChdDSUhNMG9nS0VJQ0FnSUNwd2VqbnNnRRAB",
            "relativePublishTimeDescription": "3 months ago",
            "rating": 5,
            "text": {
              "text": "Amazing service. Treated with so much kindness and patience. This is my go to shoppers and always will be.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "Amazing service. Treated with so much kindness and patience. This is my go to shoppers and always will be.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Steve John",
              "uri": "https://www.google.com/maps/contrib/106512126226664330616/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocKNCJPcU68gNxXboULQ2rTVc_-5cDTAd2DkDD3yKIGV=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-08-05T00:11:11Z"
          },
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/reviews/ChZDSUhNMG9nS0VJQ0FnSUN5aHFqdEZnEAE",
            "relativePublishTimeDescription": "2 years ago",
            "rating": 5,
            "text": {
              "text": "The young woman in the beauty department was so nice and helpful. She threw in some great, deluxe samples when I checked out, and was attentive and lovely. Store is clean and well-organized and has a good kitchen/pantry section as well.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "The young woman in the beauty department was so nice and helpful. She threw in some great, deluxe samples when I checked out, and was attentive and lovely. Store is clean and well-organized and has a good kitchen/pantry section as well.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Angela Miller",
              "uri": "https://www.google.com/maps/contrib/100271125110843672123/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjVGHz_BoktIyzpnSuPetdJR456YX4MmYtSOBO5xGMSFyHs=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2021-01-28T01:07:58Z"
          },
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/reviews/ChdDSUhNMG9nS0VJQ0FnSUNTZ0tUTjF3RRAB",
            "relativePublishTimeDescription": "2 years ago",
            "rating": 5,
            "text": {
              "text": "The cosmetician, Meghan helped my eight year old daughter buy Christmas gifts for me. Took her around the cosmetic department,was patient and still helped other customers. My kid had a great time and feels so proud to have been able to shop for me. Couldn’t have asked for a better experience.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "The cosmetician, Meghan helped my eight year old daughter buy Christmas gifts for me. Took her around the cosmetic department,was patient and still helped other customers. My kid had a great time and feels so proud to have been able to shop for me. Couldn’t have asked for a better experience.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Tanya Carroll",
              "uri": "https://www.google.com/maps/contrib/114009370637860034084/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjXYoJuNs7VfC1K8jH03rjnlTBJmCEU2WqpD2vvLeMDQtw=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2020-12-11T01:22:34Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/photos/AcJnMuE2JUj67Ff1UfrjTqBL799OABYNWNL8Id3Ilfv_vedyX9SBcF5OHDvpvs4ZIZI4Ev2cPUNk7TF0GMAq7HNED4Z6XWl2vUoTIJ2-FoMIdcbmqT-pcAknsDBlU7f2-_7F2EgIeqZpStRKzrV3oKKj9qRdRpAgPytFe1cV",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Shoppers Drug Mart",
                "uri": "//maps.google.com/maps/contrib/114907059587157340251",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjU0ZOdKi5_0NjpwlbHjUd5xipYYfYtmkhQh6S9TCT46_qQ=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/photos/AcJnMuGw_5hYxX1dem8L-MUlt71e8ObpeeYJlnG5X9K_K5B4d3wIIOtJVb1oXEVOvFEwavaa7BqVCmZkvrVlHvJRu__hoLpXxhU_VcEaJOOo2gO086nWeDfdKyH3_-WJEoGj-oDssuIQtIjMzGBH8nu0_i-hz896n00UJQEw",
            "widthPx": 1920,
            "heightPx": 1080,
            "authorAttributions": [
              {
                "displayName": "Max Tardy",
                "uri": "//maps.google.com/maps/contrib/104455911813715459810",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVZn49tWqwHs3IjgTKSHBviZpTPz6LVS21_qkyM5SeyRqGJ=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/photos/AcJnMuG8rOeYBKbzr_L7FVtlJsw5TOLO3u8AHVbPYWPxrSfq6FqS32nDypQ7QAcGcvI5BbyRBNnoKDfgClJ2fA7Tn1mpeQjCMwdK4lNiWs_X1_cIMUAb22I3raDS9jaVNs8swsKQzzA3_n1HxNLxGUBHjoxn-qOwMW8aQTUG",
            "widthPx": 1920,
            "heightPx": 1080,
            "authorAttributions": [
              {
                "displayName": "Max Tardy",
                "uri": "//maps.google.com/maps/contrib/104455911813715459810",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVZn49tWqwHs3IjgTKSHBviZpTPz6LVS21_qkyM5SeyRqGJ=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/photos/AcJnMuFksymSJwLvCSQuGEri4b9WPsATG05LRvobXUr90YeJLdlU6KyKBcgPNaqhy_OXA1RffJJSb0kdkNC1NUTkJzpdNm02CGS_yBjk7S0NX3cFJeXNnkiNCs6UBgG6P75mdWj-qho_OLwFToU-IBDeRjgwcS2flZX0AT7e",
            "widthPx": 1080,
            "heightPx": 1920,
            "authorAttributions": [
              {
                "displayName": "Max Tardy",
                "uri": "//maps.google.com/maps/contrib/104455911813715459810",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVZn49tWqwHs3IjgTKSHBviZpTPz6LVS21_qkyM5SeyRqGJ=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/photos/AcJnMuFPOsHo59KT4JLiClyCc5KCSef9jUX_GY6MjdYfJi__pBPRtkjcTzfNfUKi4_JwRnTtmbf2QVApl7mK1sce2EVuVCk4--fcSAQpOiuAlafdX4oZMbWEVIURJJF_QQiDmDfXCV3u9LqIC3YoJqaEWOrLtqQum2FTgviL",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "DP Steyn",
                "uri": "//maps.google.com/maps/contrib/108562783738835265122",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXqptcmBpkkjiQprSf1AYOUu27QdAF47V5phqaHywQilyLt=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/photos/AcJnMuHmegn-CH0iLkHiLCM3gUUUFdgxLwM30m3qJA4Enl3aF81eM3gmyBSgKB6PNP8_e28mYXg9qCpkfzG8A_txi7zsLd8S5WHXGfu5E6IYtlfInb1KU_6uxSrSfVMAcOl8tr6_MLkPWpCRUQMW1U5jQ4sSlJDZKenPj13o",
            "widthPx": 1080,
            "heightPx": 1920,
            "authorAttributions": [
              {
                "displayName": "Max Tardy",
                "uri": "//maps.google.com/maps/contrib/104455911813715459810",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVZn49tWqwHs3IjgTKSHBviZpTPz6LVS21_qkyM5SeyRqGJ=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/photos/AcJnMuHLjvjcigmCy2pzlOmitpVw_PA6e5X6GOwh9vK6CI_ywbjx5bbeeIyTRf-Hvw-F_wLUCjC5VU6MP7-vizK7viiaiMOkw4W5dfOTS8h-hJC7U9WGCCJEusLVuktXE782Cj6q5n6Iw29XCOX477yP5pLu5TMm8DSIQyha",
            "widthPx": 1920,
            "heightPx": 1080,
            "authorAttributions": [
              {
                "displayName": "Max Tardy",
                "uri": "//maps.google.com/maps/contrib/104455911813715459810",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjVZn49tWqwHs3IjgTKSHBviZpTPz6LVS21_qkyM5SeyRqGJ=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/photos/AcJnMuHAIarA9MM496bPubfMLVXbAEfNoUSbVwtpV6QfnBz_KxOR29jke68MxFEX_4dBJcUV7Y38rCKGmrZC0louFe-B4-068vatJc6v2v-lv9jjwbYmjwtXzuLZUmhafXaXW0nHT_E8wMkUdZVI05h9Kqf_hdbb8CQApbyP",
            "widthPx": 4032,
            "heightPx": 3024,
            "authorAttributions": [
              {
                "displayName": "DP Steyn",
                "uri": "//maps.google.com/maps/contrib/108562783738835265122",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXqptcmBpkkjiQprSf1AYOUu27QdAF47V5phqaHywQilyLt=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/photos/AcJnMuFOqDJJmxLssC24HrGxwi2jls8m8F8VKa6irfk1wwfQBJa_MOT4SQ-Qoskl20Gg0frz18V-rtjW5KWP7Dj1N7siUbO41LfVT80kR9ims2oEJ0yNnls0LCib2GVMhkbEfTYrD4v8DYDdBFGR5CUTVQM1Y6nh4AyJLVYz",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Shoppers Drug Mart",
                "uri": "//maps.google.com/maps/contrib/114907059587157340251",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjU0ZOdKi5_0NjpwlbHjUd5xipYYfYtmkhQh6S9TCT46_qQ=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJ7UBlK5chWksRwO7yhxPXyIQ/photos/AcJnMuHqdNkurJxqYd1xpx1SQnVXEtO0AtNp8t829Ya_Fx6GxgGjqsedhy2VUZj2r_uV8S6kJPJQ57wzR7YWoIZ8jO0dJ8k_3stnNlPqFOYdiKYKv12IGOCMmQsG-_vuuwHCDI0lSNLPohTHY4D0iUKCZRZqXibtr54nMXa4",
            "widthPx": 2160,
            "heightPx": 3840,
            "authorAttributions": [
              {
                "displayName": "Rajesh Barua (Emon)",
                "uri": "//maps.google.com/maps/contrib/104410458798803735518",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjXtLC7PAlAgsvl5UDDkXXqhbfRu_W__NGjcN_9D218jB55W=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      },
      {
        "name": "places/ChIJd6qIyoAhWksRFU_btnUCsQ8",
        "id": "ChIJd6qIyoAhWksRFU_btnUCsQ8",
        "types": [
          "pharmacy",
          "health",
          "store",
          "point_of_interest",
          "establishment"
        ],
        "nationalPhoneNumber": "(902) 429-1700",
        "internationalPhoneNumber": "+1 902-429-1700",
        "formattedAddress": "6139 Quinpool Rd, Halifax, NS B3L 4P6, Canada",
        "addressComponents": [
          {
            "longText": "6139",
            "shortText": "6139",
            "types": [
              "street_number"
            ],
            "languageCode": "en-US"
          },
          {
            "longText": "Quinpool Road",
            "shortText": "Quinpool Rd",
            "types": [
              "route"
            ],
            "languageCode": "en"
          },
          {
            "longText": "West End",
            "shortText": "West End",
            "types": [
              "sublocality_level_1",
              "sublocality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax",
            "shortText": "Halifax",
            "types": [
              "locality",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Halifax Regional Municipality",
            "shortText": "Halifax Regional Municipality",
            "types": [
              "administrative_area_level_2",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Nova Scotia",
            "shortText": "NS",
            "types": [
              "administrative_area_level_1",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "Canada",
            "shortText": "CA",
            "types": [
              "country",
              "political"
            ],
            "languageCode": "en"
          },
          {
            "longText": "B3L 4P6",
            "shortText": "B3L 4P6",
            "types": [
              "postal_code"
            ],
            "languageCode": "en-US"
          }
        ],
        "plusCode": {
          "globalCode": "87PRJCW3+GW",
          "compoundCode": "JCW3+GW Halifax, NS, Canada"
        },
        "location": {
          "latitude": 44.646262,
          "longitude": -63.595205
        },
        "viewport": {
          "low": {
            "latitude": 44.6449997197085,
            "longitude": -63.596596930291511
          },
          "high": {
            "latitude": 44.6476976802915,
            "longitude": -63.5938989697085
          }
        },
        "rating": 2.9,
        "googleMapsUri": "https://maps.google.com/?cid=1130687686048960277",
        "websiteUri": "https://stores.shoppersdrugmart.ca/en/store/137/?utm_source=G&utm_medium=lpm&utm_campaign=LPM_SDM",
        "regularOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 0,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 8,
                "minute": 0
              },
              "close": {
                "day": 6,
                "hour": 22,
                "minute": 0
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 10:00 PM",
            "Tuesday: 8:00 AM – 10:00 PM",
            "Wednesday: 8:00 AM – 10:00 PM",
            "Thursday: 8:00 AM – 10:00 PM",
            "Friday: 8:00 AM – 10:00 PM",
            "Saturday: 8:00 AM – 10:00 PM",
            "Sunday: 8:00 AM – 10:00 PM"
          ]
        },
        "utcOffsetMinutes": -240,
        "adrFormatAddress": "\u003cspan class=\"street-address\"\u003e6139 Quinpool Rd\u003c/span\u003e, \u003cspan class=\"locality\"\u003eHalifax\u003c/span\u003e, \u003cspan class=\"region\"\u003eNS\u003c/span\u003e \u003cspan class=\"postal-code\"\u003eB3L 4P6\u003c/span\u003e, \u003cspan class=\"country-name\"\u003eCanada\u003c/span\u003e",
        "businessStatus": "OPERATIONAL",
        "userRatingCount": 54,
        "iconMaskBaseUri": "https://maps.gstatic.com/mapfiles/place_api/icons/v2/pharmacy_pinlet",
        "iconBackgroundColor": "#F88181",
        "displayName": {
          "text": "Shoppers Drug Mart",
          "languageCode": "en"
        },
        "primaryTypeDisplayName": {
          "text": "Pharmacy",
          "languageCode": "en-US"
        },
        "currentOpeningHours": {
          "openNow": true,
          "periods": [
            {
              "open": {
                "day": 0,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              },
              "close": {
                "day": 0,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 12
                }
              }
            },
            {
              "open": {
                "day": 1,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              },
              "close": {
                "day": 1,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 13
                }
              }
            },
            {
              "open": {
                "day": 2,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              },
              "close": {
                "day": 2,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 7
                }
              }
            },
            {
              "open": {
                "day": 3,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              },
              "close": {
                "day": 3,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 8
                }
              }
            },
            {
              "open": {
                "day": 4,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              },
              "close": {
                "day": 4,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 9
                }
              }
            },
            {
              "open": {
                "day": 5,
                "hour": 8,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              },
              "close": {
                "day": 5,
                "hour": 22,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 10
                }
              }
            },
            {
              "open": {
                "day": 6,
                "hour": 10,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              },
              "close": {
                "day": 6,
                "hour": 18,
                "minute": 0,
                "date": {
                  "year": 2023,
                  "month": 11,
                  "day": 11
                }
              }
            }
          ],
          "weekdayDescriptions": [
            "Monday: 8:00 AM – 10:00 PM",
            "Tuesday: 8:00 AM – 10:00 PM",
            "Wednesday: 8:00 AM – 10:00 PM",
            "Thursday: 8:00 AM – 10:00 PM",
            "Friday: 8:00 AM – 10:00 PM",
            "Saturday: 10:00 AM – 6:00 PM",
            "Sunday: 8:00 AM – 10:00 PM"
          ],
          "specialDays": [
            {
              "date": {
                "year": 2023,
                "month": 11,
                "day": 11
              }
            }
          ]
        },
        "primaryType": "pharmacy",
        "shortFormattedAddress": "Quinpool Towers, 6139 Quinpool Rd, Halifax",
        "reviews": [
          {
            "name": "places/ChIJd6qIyoAhWksRFU_btnUCsQ8/reviews/ChdDSUhNMG9nS0VJQ0FnSUNGallxSnF3RRAB",
            "relativePublishTimeDescription": "in the last week",
            "rating": 2,
            "text": {
              "text": "EDIT: The pharmacist himself, if you can get him, is great.  Very polite and helpful!\n\nThere have been a bunch of missteps but as an example, this week I'm told that even though they got my script last week, it will need to be ordered in (and hasn't been yet) and now won't be available until Wednesday earliest.  My question is, why wasn't it ordered last week or over the weekend - they're open sat/sun?  The old pharmacy team was super helpful and were always quick with filling scripts and would give you a call with issues... really disappointing.  Communication is poor.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "EDIT: The pharmacist himself, if you can get him, is great.  Very polite and helpful!\n\nThere have been a bunch of missteps but as an example, this week I'm told that even though they got my script last week, it will need to be ordered in (and hasn't been yet) and now won't be available until Wednesday earliest.  My question is, why wasn't it ordered last week or over the weekend - they're open sat/sun?  The old pharmacy team was super helpful and were always quick with filling scripts and would give you a call with issues... really disappointing.  Communication is poor.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Katie Wright",
              "uri": "https://www.google.com/maps/contrib/104869340160118045293/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjWBrT3U4s0feuG8MG6hfelJsCziugiQUG2_Ep0vcDYMLs8=s128-c0x00000000-cc-rp-mo-ba4"
            },
            "publishTime": "2023-11-01T17:32:43Z"
          },
          {
            "name": "places/ChIJd6qIyoAhWksRFU_btnUCsQ8/reviews/ChZDSUhNMG9nS0VJQ0FnSUQ1d012Y0NnEAE",
            "relativePublishTimeDescription": "2 weeks ago",
            "rating": 1,
            "text": {
              "text": "This pharmacy is just bad. I don’t know why, but many on the pharmacy team are not respectful with patient interactions. There is one guy in particular who seems malicious for no reason. Be prepared to not get a call back when they say they will (for refills). If they make a mistake, they make you wait hours to wait for them to fill the correct prescription. The wait is always long no matter the time of day. I understand that they are probably overworked and stressed but that is no excuse to take it out on patients. This is not an isolated incident of rude and bad service at this location, just read the other reviews and they say the same thing. Shoppers responding to these reviews that say they are concerned and want to help is not genuine if they seemingly don’t address what seems to be over year of the same complaints. Do what I did and move over to a different shoppers or pharmacy. Ps. You can be a miserable person, but I take it personally when it impacts my time and wellbeing.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "This pharmacy is just bad. I don’t know why, but many on the pharmacy team are not respectful with patient interactions. There is one guy in particular who seems malicious for no reason. Be prepared to not get a call back when they say they will (for refills). If they make a mistake, they make you wait hours to wait for them to fill the correct prescription. The wait is always long no matter the time of day. I understand that they are probably overworked and stressed but that is no excuse to take it out on patients. This is not an isolated incident of rude and bad service at this location, just read the other reviews and they say the same thing. Shoppers responding to these reviews that say they are concerned and want to help is not genuine if they seemingly don’t address what seems to be over year of the same complaints. Do what I did and move over to a different shoppers or pharmacy. Ps. You can be a miserable person, but I take it personally when it impacts my time and wellbeing.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "G G",
              "uri": "https://www.google.com/maps/contrib/101411170063584445345/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocIYNZNtn7MEqfwJGOqmtRq694dfYJcmFgVNXJrL5DeT=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-18T12:20:43Z"
          },
          {
            "name": "places/ChIJd6qIyoAhWksRFU_btnUCsQ8/reviews/ChdDSUhNMG9nS0VJQ0FnSUM1cnRHQWpnRRAB",
            "relativePublishTimeDescription": "3 weeks ago",
            "rating": 1,
            "text": {
              "text": "The pharmacy's organization is commendable; however, a concerning incident occurred involving a lady who incessantly harassed my 10-year-old son. She followed him relentlessly, baselessly accusing him of shoplifting. This behavior was not only disrespectful but also deeply unsettling for my child, inducing unwarranted fear and guilt over an unfounded accusation. It is imperative that you prioritize the training of your employees to exhibit empathy, particularly towards children. Such conduct is far from setting a positive example for young impressionable minds.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "The pharmacy's organization is commendable; however, a concerning incident occurred involving a lady who incessantly harassed my 10-year-old son. She followed him relentlessly, baselessly accusing him of shoplifting. This behavior was not only disrespectful but also deeply unsettling for my child, inducing unwarranted fear and guilt over an unfounded accusation. It is imperative that you prioritize the training of your employees to exhibit empathy, particularly towards children. Such conduct is far from setting a positive example for young impressionable minds.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Mona Faouri",
              "uri": "https://www.google.com/maps/contrib/112461178473943923035/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjX2piBPkqSwtijn5aZXZkvTogNBBqTSoWKrQcWDXAa5bl5b=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-10-13T15:01:06Z"
          },
          {
            "name": "places/ChIJd6qIyoAhWksRFU_btnUCsQ8/reviews/ChdDSUhNMG9nS0VJQ0FnSUNaN2IzSzFRRRAB",
            "relativePublishTimeDescription": "a month ago",
            "rating": 1,
            "text": {
              "text": "AVOID BEUTY SECTION!!! I went here to buy some makeup and had a very scary experience. One of the employees stocked and harassed me to the point where I felt very uncomfortable. While I was looking at the display she approached me asking if there was anything you could help with. I said no and she pulled up a stool stilling right next to me. She continuously asked me if she could help me with anything. Then when I picked up a product she said “are you ready to go to the front?” I said no I’m shopping she continues to follow me around the entire store. Meanwhile about 6 other employees asked me If I needed help. They followed me around until I went to the cash register. I had put one one the products back and she had another employee ask where it was and why I wasn’t buying it. I have already called customer service. I am a loyal customer here and like shopping and looking at products. I now feel so scared and uncomfortable. I cannot believe they treat clients this way. I have contacted customer service and they did nothing.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "AVOID BEUTY SECTION!!! I went here to buy some makeup and had a very scary experience. One of the employees stocked and harassed me to the point where I felt very uncomfortable. While I was looking at the display she approached me asking if there was anything you could help with. I said no and she pulled up a stool stilling right next to me. She continuously asked me if she could help me with anything. Then when I picked up a product she said “are you ready to go to the front?” I said no I’m shopping she continues to follow me around the entire store. Meanwhile about 6 other employees asked me If I needed help. They followed me around until I went to the cash register. I had put one one the products back and she had another employee ask where it was and why I wasn’t buying it. I have already called customer service. I am a loyal customer here and like shopping and looking at products. I now feel so scared and uncomfortable. I cannot believe they treat clients this way. I have contacted customer service and they did nothing.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "Anya Mcpherson",
              "uri": "https://www.google.com/maps/contrib/103262632499093275070/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a/ACg8ocLZZZyedcCAc3MKQ5oWo7lNNpLt5h9K9J9nKfO9kZnC=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-09-15T23:12:46Z"
          },
          {
            "name": "places/ChIJd6qIyoAhWksRFU_btnUCsQ8/reviews/ChZDSUhNMG9nS0VJQ0FnSUN4Mi1TZ1FREAE",
            "relativePublishTimeDescription": "5 months ago",
            "rating": 1,
            "text": {
              "text": "This pharmacy seems like it’s very poorly run. Takes days to fill a script. They tell you your prescription will be ready on a certain day, and then they tell you it’s not ready and to come back tomorrow (for multiple days). I have been coming here for about a year and I’m definitely going to switch. They seem understaffed and overwhelmed, clearly there are some deficiencies in their management. I commonly have to wait minimum 30 mins to an hour when I come to pick up prescriptions, which are supposed to be ready. Don’t come here if you’re in a rush or you need your medication the same day.",
              "languageCode": "en"
            },
            "originalText": {
              "text": "This pharmacy seems like it’s very poorly run. Takes days to fill a script. They tell you your prescription will be ready on a certain day, and then they tell you it’s not ready and to come back tomorrow (for multiple days). I have been coming here for about a year and I’m definitely going to switch. They seem understaffed and overwhelmed, clearly there are some deficiencies in their management. I commonly have to wait minimum 30 mins to an hour when I come to pick up prescriptions, which are supposed to be ready. Don’t come here if you’re in a rush or you need your medication the same day.",
              "languageCode": "en"
            },
            "authorAttribution": {
              "displayName": "frank",
              "uri": "https://www.google.com/maps/contrib/107878429701291797557/reviews",
              "photoUri": "https://lh3.googleusercontent.com/a-/ALV-UjWi-eBmdLZJxUV8MNQe-7zj3XPUV-ySi4iwRrYpahHQSQI=s128-c0x00000000-cc-rp-mo"
            },
            "publishTime": "2023-05-26T19:24:03Z"
          }
        ],
        "photos": [
          {
            "name": "places/ChIJd6qIyoAhWksRFU_btnUCsQ8/photos/AcJnMuFU7SbVmv-ZWYBAW2qsl91L3KMtvRF6t1k6dF_RGQxeSBmuEOLdqKHfSLEgGw5eaOT03MXBPQQkG-nk7g6BuGFyT3e1fTvg0Y5f00-46L2pV9yjo46zokRfYc2CdrTwV00S8EaYGCPwpWaKZrlXetrHGIIfzVg0uh78",
            "widthPx": 4608,
            "heightPx": 2592,
            "authorAttributions": [
              {
                "displayName": "mei mei Sing",
                "uri": "//maps.google.com/maps/contrib/107601656855533553582",
                "photoUri": "//lh3.googleusercontent.com/a/ACg8ocKCZiC95jbQncGrs1H7Ce9RiG3nLccBB0b4HqUsy7ex=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJd6qIyoAhWksRFU_btnUCsQ8/photos/AcJnMuF83ToiBRNE1rAqS87C8VJvYpQHIyAfTFk5tOGDabvwv3PHEIBpcBS8yl13-uJi_b66c8lliftQXC6rkvV3sZbIvEQrZBVW5MIAYgp-Ewo2jWpubODNEXd8ALxKubh_dQj7-dt3Ac5o5rnHcpIAhX22pcmH85Kq-rlR",
            "widthPx": 2592,
            "heightPx": 4608,
            "authorAttributions": [
              {
                "displayName": "Didar Nanakaly",
                "uri": "//maps.google.com/maps/contrib/105704589314169600764",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWP-IIt5uiLdXrwuKT1NHO5uNkiCZiVoOVyXeCf5O7X7MIr=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJd6qIyoAhWksRFU_btnUCsQ8/photos/AcJnMuHarJQlGxeZaerq4juguQQFAz0tmGGlwq21gVxU-_aH7tjOxLcYyXK3ozOVtoLh9qsQyiGdLc39LEJu6Surpi_ZS_ae1xCMgLGWa5qAqVsczHjKeKZOjI6JQbyeHcDz-Z7DGnW0iu3umU9n6S_24JbHZx5cf_Zbrv-R",
            "widthPx": 4000,
            "heightPx": 3000,
            "authorAttributions": [
              {
                "displayName": "Mitchell",
                "uri": "//maps.google.com/maps/contrib/113176259353249179848",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjUckMp4uu7r67zzEQ1plFkunVGVVtP8qeaskpZ_uErSaHZy=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJd6qIyoAhWksRFU_btnUCsQ8/photos/AcJnMuHU22U8Ak5ewrOXZBrrAsJqvctmmfmUEO44eYrLYEIc8C5-w5h3eBaofC19fKmQmxZnGfGDRDOvMIdmCVA_7-6RP8ytwJjxnxR_XE3NFSmDc9MYnIt3ilkm08Tfr4P3a17wtZluirPRRAw_VGat9XmLSXl7bp7J9Ioo",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Shoppers Drug Mart",
                "uri": "//maps.google.com/maps/contrib/116129224309074970012",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWxO6idUTJ6fOIcdW_iuvl9Gl1s3M7QRwlu7Y3wNN-hhP8=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJd6qIyoAhWksRFU_btnUCsQ8/photos/AcJnMuGjU6zC2jxWUT2c6rLV4RATk_XR2naxS1Q6gT_XIf-xVHPm_pHaascr6YdMEhwmgPiHAhd8tRt_n1-NUVpo5GEIVY9kAl1BRMsxED5YdIBETCeNLlmDclb7v7LhtX7Z48GZJzyUQABgDNC5g3ucTGyztTr5s_BVUzaf",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Shoppers Drug Mart",
                "uri": "//maps.google.com/maps/contrib/116129224309074970012",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWxO6idUTJ6fOIcdW_iuvl9Gl1s3M7QRwlu7Y3wNN-hhP8=s100-p-k-no-mo"
              }
            ]
          },
          {
            "name": "places/ChIJd6qIyoAhWksRFU_btnUCsQ8/photos/AcJnMuEpxH0k2vMrbDKRq4bHWVPNSPEKcQ44GvUAQdBczHWqXsxqH0a2UNuLsan7NjdFFi5Iv1ujHpRTpJ7peGsSm9QJ-nOn5yLXVY2H3CeK9QHGRD_TBltLoiLSqC1AKfQKLo16Lm4k-uQTqoDW7-XbWqiOkBf_lu2ffVdi",
            "widthPx": 720,
            "heightPx": 720,
            "authorAttributions": [
              {
                "displayName": "Shoppers Drug Mart",
                "uri": "//maps.google.com/maps/contrib/116129224309074970012",
                "photoUri": "//lh3.googleusercontent.com/a-/ALV-UjWxO6idUTJ6fOIcdW_iuvl9Gl1s3M7QRwlu7Y3wNN-hhP8=s100-p-k-no-mo"
              }
            ]
          }
        ],
        "paymentOptions": {
          "acceptsCreditCards": true,
          "acceptsDebitCards": true,
          "acceptsCashOnly": false,
          "acceptsNfc": true
        },
        "accessibilityOptions": {
          "wheelchairAccessibleParking": true,
          "wheelchairAccessibleEntrance": true
        }
      }
    ];
  isLoading = false;
  filterBy = "POPULARITY";

  constructor(
    private userService: UserService
  ) { }

  ngOnInit() {
    this.isLoading = true;
    this.getCurrentLocationDetails();
  }

  getCurrentLocationDetails() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.currentLocation = position;
        this.getMedicalStores();
        this.isLoading = false;
      }, (error: GeolocationPositionError) => {
        switch(error.code) {
          case error.PERMISSION_DENIED:
            alert("User denied the request for Geolocation.");
            break;
          case error.POSITION_UNAVAILABLE:
            alert("Location information is unavailable.");
            break;
          case error.TIMEOUT:
            alert("The request to get user location timed out.");
            break;
        }
      });
    } else {
      alert("Geolocation services not available on this browser.");
    }
  }

  getMedicalStores() {
    const requestBody = {
      "includedTypes": [
          "pharmacy"
      ],
      "maxResultCount": 20,
      "rankPreference": this.filterBy,
      "locationRestriction": {
          "circle": {
              "center": {
                  "latitude": this.currentLocation.coords.latitude,
                  "longitude": this.currentLocation.coords.longitude
              },
              "radius": 20000.0
          }
      }
    };
    this.userService.getMedicalStoresInCurrentLocation(requestBody).subscribe((response) => {
      this.medicalStores = response.places;
    }, (error) => {
      alert("Error while fetching store data.");
    })
  }

  onFilterChange() {
    this.getMedicalStores();
  }
}
