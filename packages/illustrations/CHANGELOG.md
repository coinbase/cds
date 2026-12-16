## 4.53.0 (2026-12-16)

### 🚀 Features

- Publish illustrations 2026-12-16

  ##### ⭐️ Added (29)

  ###### Pictogram (9)
  - accountUnderReview
  - borrowWalletRetail
  - cryptoAndMoreRetail
  - derivativesLoop
  - fiatDollars
  - gauge
  - helpCenterNavigationRetail
  - listingFeesRetail
  - moneyEarnRetail

  ###### SpotIcon (9)
  - accountUnderReview
  - borrowWalletRetail
  - cryptoAndMoreRetail
  - derivativesLoop
  - fiatDollars
  - gauge
  - helpCenterNavigationRetail
  - listingFeesRetail
  - moneyEarnRetail

  ###### SpotSquare (11)
  - accountUnderReview
  - borrow
  - borrowWalletRetail
  - cryptoAndMoreRetail
  - derivativesLoop
  - fiatDollars
  - gauge
  - helpCenterNavigationRetail
  - listingFeesRetail
  - moneyEarnRetail
  - ratDashboard

  ##### ⭐️ Updated (89)

  ###### Pictogram (12)
  - baseDoor
  - baseErrorSmall
  - baseLocationSmall
  - baseSignin
  - bigBtcSend
  - coinbaseUnlockOffers
  - congratulations
  - hardwareWallet
  - newTradeError
  - podium
  - robot
  - tokenSales

  ###### HeroSquare (28)
  - baseCreatorCoin
  - baseErrorButterfly
  - chickenFishSystemError
  - coinbaseOneZeroPromotion
  - congratulationsOnEarningCrypto
  - cryptoEconomy
  - cryptoPortfolioUsdc
  - discardAssets
  - earnCryptoInterest
  - earnMore
  - engagement
  - gamer
  - graphChartTrading
  - instoOnChain
  - instoPrimeStaking
  - ledgerAccess
  - ledgerPlugin
  - lightningNetworkTransfer
  - optInPushNotificationsEmail
  - oracle
  - primeDeFi
  - primeEarn
  - primeStaking
  - public
  - quest
  - taxesDetails
  - tradingPerpetualsUsdc
  - walletAsset

  ###### SpotIcon (3)
  - derivatives
  - futures
  - walletAsAServiceProduct

  ###### SpotRectangle (25)
  - bridging
  - cbbtc
  - cbEth
  - clawMachinePig
  - connectWalletTutorial
  - decentralization
  - digitalCollectibles
  - graphChartTrading
  - insto
  - instoPrimeStaking
  - leadingProtocol
  - leadingProtocolMorpho
  - ledgerFailed
  - ledgerSignatureRejected
  - primeDeFi
  - primeEarn
  - primeStaking
  - ratMigration
  - ratMigrationerror
  - secureAndTrusted
  - secureGlobalTransactions
  - sendCryptoFaster
  - stressTestedColdStorage
  - tokenSales
  - trendingHotAssets

  ###### SpotSquare (21)
  - baseCheckMedium
  - baseDecentralizationMedium
  - baseSendMedium
  - baseUsdcMedium
  - bigBtc
  - coinbaseUnlockOffers
  - collectingNfts
  - cryptoAndMore
  - cryptoEconomyArrows
  - documentCertified
  - earnInterestOnCryptocurrency
  - freeBtc
  - giftBoxCrypto
  - instoPixDeposits
  - pixBankDeposits
  - pixDeposits
  - primeDeFi
  - primeEarn
  - starToken
  - swapEth
  - switchReward

## 4.52.1 (2026-12-14)

### 🩹 Fixes

- Add a machine-readable report to the icons and illustrations syncs, and a Sync Figma Assets workflow that runs them and opens a pull request. Set `SYNC_REPORT_PATH` to write a JSON report of the changes and of the assets the sync rejected, with a Figma link and a fix for each. `sync-icons` now collects every malformed icon set instead of stopping at the first, and skips them rather than failing the sync. Internal tooling only; the published `esm`/`dts` output is unchanged for consumers.

## 4.52.0 (2026-12-01)

### 🚀 Features

- Publish illustrations 2026-12-01

  ##### ⭐️ Updated (2)

  ###### HeroSquare (2)
  - arrowsUpDown
  - mcLoad

### 🩹 Fixes

- Add two native sinks to the `sync-illustrations` tooling: `IosAssetCatalogSink` (an asset catalog with light/dark SVG appearances and `<Type>Name` enums for `CDSDesignSystem`) and `AndroidVectorDrawableSink` (light and dark vector drawables and `<Type>Name` companion properties for `:cds`), active when `SYNC_ILLUSTRATIONS_NATIVE_REPO` points at a mobile-skunkworks checkout. Internal tooling only; the published `esm`/`dts` output is unchanged for consumers.
- Make `sync-illustrations` validate before it publishes. Sinks now `plan` their changes first, the Android sink rejects `pathData` over aapt2's 32,767-character resource string limit with an actionable per-illustration report, and the run publishes the illustrations that validate while exiting nonzero for the rest. New flags: `--dry-run` (full validation, no writes) and `--all-or-nothing` (a sink with any failed illustration publishes nothing). Internal tooling only; the published `esm`/`dts` output is unchanged for consumers.
- Add a machine-readable report to the icons and illustrations syncs, and a Sync Figma Assets workflow that runs them and opens a pull request. Set `SYNC_REPORT_PATH` to write a JSON report of the changes and of the assets the sync rejected, with a Figma link and a fix for each. `sync-icons` now collects every malformed icon set instead of stopping at the first, and skips them rather than failing the sync. Internal tooling only; the published `esm`/`dts` output is unchanged for consumers.

## 4.51.0 (2026-11-13)

### 🚀 Features

- Publish illustrations 2026-11-13

  ##### ⭐️ Added (66)

  ###### Pictogram (17)
  - chartIllos
  - cryptoPortfolio
  - depositFailed
  - derivatives
  - guideFiveThings
  - newshub
  - noPortfolio
  - pageNotFound
  - playBtn
  - rewards
  - savingFunds
  - serverError
  - success
  - temporarilyUnavailable
  - verifyEmail
  - vipBadge
  - walletEmpty

  ###### HeroSquare (1)
  - rusd

  ###### SpotIcon (29)
  - accountsNavigation
  - chartIllos
  - clock
  - cryptoPortfolio
  - depositFailed
  - derivatives
  - developerPlatformNavigation
  - earnGraph
  - futures
  - globalPayments
  - guideFiveThings
  - highRisk
  - holdingCoin
  - lowRisk
  - newshub
  - noPortfolio
  - notificationHubAnalysis
  - notifications
  - pageNotFound
  - playBtn
  - rewards
  - savingFunds
  - serverError
  - success
  - temporarilyUnavailable
  - usdcRewards
  - verifyEmail
  - vipBadge
  - walletEmpty

  ###### SpotSquare (19)
  - accountsNavigation
  - chartIllos
  - clock
  - derivatives
  - developerPlatformNavigation
  - earnGraph
  - error
  - globalPayments
  - highRisk
  - holdingCoin
  - lowRisk
  - newshub
  - notificationHubAnalysis
  - notifications
  - playBtn
  - rewards
  - savingFunds
  - usdcRewards
  - vipBadge

  ##### ⭐️ Updated (7)

  ###### HeroSquare (5)
  - arrowsUpDown
  - filter
  - genniusLaunch
  - mcLoad
  - ship

  ###### SpotSquare (2)
  - pageNotFound
  - temporarilyUnavailable

## 4.50.0 (2026-11-05)

### 🚀 Features

- Publish illustrations 2026-11-05

  ##### ⭐️ Added (20)

  ###### Pictogram (8)
  - faceScan
  - fingerprint
  - highRisk
  - lowRisk
  - passKey
  - retakeKnowledgeQuiz
  - submitID
  - takeKnowledgeQuiz

  ###### SpotSquare (12)
  - camera
  - depositFailed
  - depositPending
  - microphone
  - pageNotFound
  - serverError
  - success
  - temporarilyUnavailable
  - tradesEmpty
  - verifyIdentity
  - walletEmpty
  - watchListEmpty

  ##### ⭐️ Updated (21)

  ###### Pictogram (2)
  - instoCrypto101
  - instoGem

  ###### HeroSquare (7)
  - instoAdd2Fa
  - instoCoinbaseOneProtectedCrypto
  - instoEnableBiometrics
  - instoEthStakingRewards
  - instoPrimeStaking
  - instoRequestSent
  - instoWalletSecurity

  ###### SpotRectangle (10)
  - insto
  - instoAboutOnchain
  - instoApiKey
  - instoCurrency
  - instoEthStakingMovement
  - instoGetStartedInMinutes
  - instoPrimeStaking
  - instoRefreshKey
  - instoSetupComplete
  - instoSetupOnchain

  ###### SpotSquare (2)
  - instoDappWallet
  - instoSecurityKey

## 4.49.1 (2026-10-26)

### 🩹 Fixes

- Stop publishing declaration maps. The shared `tsconfig.project.json` enables `declarationMap`, and the illustrations build only turned off `sourceMap`, so every published `.d.ts` came with an empty `.d.ts.map` (`"mappings": ""`) pointing at `src/`, which is not published. Turning them off removes ~6,400 files from the package; `.d.ts` output and import paths are unchanged.
- Rewrite the `sync-illustrations` tooling as source → engine → sinks, fixing the rename, gradient-fill and short-hex handling of the old script, and regenerate `manifest.json` in the new keyed format. Internal tooling and devDependency changes only; the published `esm`/`dts` output is unchanged for consumers.

## 4.49.0 (2026-10-01)

### 🚀 Features

- Publish illustrations 2026-10-01

  ##### ⭐️ Added (1)

  ###### HeroSquare (1)
  - usdj

## 4.48.1 (2026-09-11)

### 🩹 Fixes

- Add the `illustrations:sync-illustrations` target, which syncs illustrations from Figma and writes a version plan describing what changed. Adds sync-only devDependencies; no runtime change for consumers.

## 4.48.0 (8/12/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026-08-12. [[#842](https://github.com/coinbase/cds/pull/842)]

##### ⭐️ Added (3)

###### Pictogram (3)

- chfTrade
- eurTrade
- usdTrade

##### ⭐️ Updated (1)

###### Pictogram (1)

- cb1BankTransfers

## 4.47.0 (8/7/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026-08-07. [[#833](https://github.com/coinbase/cds/pull/833)]

##### ⭐️ Added (2)

###### HeroSquare (2)

- cbhype
- cbzec

## 4.46.0 (7/31/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026-07-31. [[#821](https://github.com/coinbase/cds/pull/821)]

##### ⭐️ Added (1)

###### Pictogram (1)

- options

## 4.45.0 (7/28/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026-07-28. [[#814](https://github.com/coinbase/cds/pull/814)]

##### ⭐️ Added (3)

###### HeroSquare (1)

- arrowsUpDown

###### SpotRectangle (1)

- keyAdv

###### SpotSquare (1)

- playButton

## 4.44.0 (6/25/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026-06-25. [[#773](https://github.com/coinbase/cds/pull/773)]

##### ⭐️ Added (2)

###### Pictogram (1)

- newTradeError

###### HeroSquare (1)

- usdr

## 4.43.0 (6/16/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026-06-16. [[#760](https://github.com/coinbase/cds/pull/760)]

##### ⭐️ Added (1)

###### HeroSquare (1)

- usdl

## 4.42.0 (6/11/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026-06-11. [[#755](https://github.com/coinbase/cds/pull/755)]

##### ⭐️ Updated (19)

###### Pictogram (10)

- instoAccount
- instoAdvancedTradingRebates
- instoAuthenticatorProgress
- instoEasyToUse
- instoDecentralizedExchange
- instoSecuredAssets
- instoBorrowingLending
- instoPasswordWalletLocked
- instoEarnGraph
- instoGem

###### HeroSquare (4)

- ship
- graduationCap
- filter
- mcLoad

###### SpotRectangle (1)

- instoRefreshKey

###### SpotSquare (4)

- instoWaiting
- instoEthStakingRewards
- instoAuthenticatorProgress
- instoProgressCircle

## 4.41.0 (6/9/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026-06-09.

##### ⭐️ Added (10)

###### Pictogram (3)

- instoBrowserMultiPlatform
- instoDecentralizedExchange
- futures

###### HeroSquare (5)

- ship
- filter
- graduationCap
- mcLoad
- instoSecurityKey

###### SpotIcon (1)

- instoInstantAccess

###### SpotSquare (1)

- instoProgressCircle

##### ⭐️ Updated (67)

###### Pictogram (19)

- browserMultiPlatform
- instoDecentralizedWeb3
- instoTrading
- instoApyInterest
- instoGlobalConnections
- instoCrypto101
- instoCoinFocus
- instoEthRewards
- instoWalletWarning
- instoBorrowCoins
- instoRiskStaking
- instoNftLibrary
- instoStakingGraph
- instoFiat
- instoEthStakingChart
- instoDecentralizationEverything
- instoEarnCoins
- instoMonitoringPerformance
- instoRestaking

###### HeroSquare (29)

- options
- predictionsMarkets
- borrowCoinsBtc
- cryptoPortfolioUsdc
- tradingPerpetualsUsdc
- instoWeb3MobileSetupStart
- multiplePortfolios
- instoEthStakingUpsell
- instoPhoneUnknown
- instoWalletSecurity
- instoEnableBiometrics
- instoAddBankAccount
- instoRequestSent
- instoKeyGenerationComplete
- instoAdd2Fa
- instoStakingMissedReturns
- instoGovernance
- instoPrivateKey
- instoEarnGlobe
- instoPrimeStaking
- instoEthStakingRewards
- instoDocumentSuccess
- instoSecurityKeyAuth
- instoOnChain
- instoKeyGenerationPending
- instoOpenEmail
- instoStaking
- instoWallet
- ensProfilePic

###### SpotIcon (1)

- instoStakingProduct

###### SpotRectangle (12)

- instoGetStartedInMinutes
- instoEthStakingMovement
- instoCurrency
- instoMargin
- instoPrimeStaking
- instoStaking
- insto
- instoEmptyTrading
- instoSetupComplete
- instoCryptoAndMore
- instoSemiCustodial
- sendCryptoFaster

###### SpotSquare (6)

- defiEarnAnnouncement
- holdCrypto
- instoStaking
- instoEthStaking
- instoPixDeposits
- instoPrimeStaking

#### 📘 Misc

- Dependency upgrades.

## 4.40.1 (5/14/2026 PST)

#### 🐞 Fixes

- Fix: add width/height="100%" to themed ESM SVG files. [[#683](https://github.com/coinbase/cds/pull/683)]

## 4.40.0 (5/12/2026 PST)

#### 🚀 Updates

- Feat: refactor illustrations package. [[#675](https://github.com/coinbase/cds/pull/675)]

## 4.39.0 (5/12/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026-05-12. [[#673](https://github.com/coinbase/cds/pull/673)]

##### ⭐️ Added (1)

###### HeroSquare (1)

- genniusLaunch

## 4.38.0 (4/16/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026-04-16. [[#620](https://github.com/coinbase/cds/pull/620)]

##### ⭐️ Added (1)

###### HeroSquare (1)

- cbmega

## 4.37.0 (4/8/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026-04-08. [[#597](https://github.com/coinbase/cds/pull/597)]

##### ⭐️ Updated (24)

###### Pictogram (3)

- download
- instoRestaking
- instoApyInterest

###### HeroSquare (8)

- instoPrivateKey
- instoStakingMissedReturns
- instoCoinbaseOneProtectedCrypto
- instoDocumentSuccess
- instoOpenEmail
- instoRequestSent
- instoKeyGenerationComplete
- instoOnChain

###### SpotIcon (5)

- instoFast
- instoDelegate
- instoPrivateClientProduct
- instantAccess
- instoRecurringPurchases

###### SpotRectangle (3)

- instoApiKey
- instoEmptyTrading
- instoCryptoAndMore

###### SpotSquare (5)

- instoUbiKey
- instoAuthenticatorProgress
- instantUnstaking
- instoAuthenticatorProgress
- instoWaiting

## 4.36.0 (3/27/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026-03-27. [[#552](https://github.com/coinbase/cds/pull/552)]

##### ⭐️ Added (3)

###### Pictogram (1)

- inrTrade

###### HeroSquare (1)

- flipStable

###### SpotSquare (1)

- inrTrade

## 4.35.0 (3/20/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026/03/20. [[#526](https://github.com/coinbase/cds/pull/526)]

##### ⭐️ Added (52)

###### Pictogram (7)

- instoBorrowCoins
- instoGlobalConnections
- instoEasyToUse
- instoCoinFocus
- instoDecentralizedExchange
- instoSecuredAssets
- instoMonitoringPerformance

###### HeroSquare (1)

- instoOnChain

###### SpotIcon (32)

- instoProductWallet
- instoSignInProduct
- instoProductCompliance
- instoProductPro
- instoBusinessProduct
- instoIdVerification
- instoCloudProduct
- instoProductCoinbaseCard
- instoLayeredNetworks
- instoAssetHubProduct
- instoPrimeProduct
- instoDataMarketplace
- instoRewardsProduct
- instoCustodyProduct
- instoDelegate
- instoPaySDKProduct
- instoAdvancedTradeProduct
- instoPrivateClientProduct
- instoFast
- instoChat
- instoAuthenticator
- instoCoinbaseOneEarn
- instoWalletAsAServiceProduct
- instoHelpCenterProduct
- instoMultiCoin
- instoShield
- instoLearningRewardsProduct
- instoRecurringPurchases
- instoBorrowProduct
- instoCommerceProduct
- instoPieChart
- instoDerivativesProduct

###### SpotRectangle (11)

- instoDesignateSigner
- instoApiKey
- instoConsensusWaitingForApprovals
- instoKey
- instoRefreshKey
- instoSetupComplete
- instoQRCode
- instoSetupOnchain
- instoMargin
- instoAboutOnchain
- instoOnchainSetupInProgress

###### SpotSquare (1)

- instoAuthenticatorProgress

##### ⭐️ Updated (12)

###### Pictogram (5)

- instoDecentralizedExchange
- instoDecentralizedWeb3
- instoRestaking
- instoApyInterest
- instoKey

###### HeroSquare (1)

- instoOnChain

###### SpotRectangle (2)

- instoEthStakingMovement
- instoCryptoAndMore

###### SpotSquare (4)

- instoSecurityKey
- instoAuthenticatorProgress
- instoWaiting
- instoDappWallet

## 4.34.0 (3/17/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026/03/17. [[#511](https://github.com/coinbase/cds/pull/511)]

##### ⭐️ Added (79)

###### Pictogram (29)

- instoEarnCoins
- instoNftLibrary
- instoWalletWarning
- instoEthRewards
- instoAdvancedTradingRebates
- instoDecentralizationEverything
- instoRiskStaking
- instoGem
- instoStakingGraph
- instoKey
- instoDecentralizedExchange
- instoSelfCustodyWallet
- instoBorrowingLending
- instoAccount
- instoEthStakingChart
- instoEarnGraph
- instoPasswordWalletLocked
- instoRestaking
- instoAddressBook
- instoDelegate
- instoCrypto101
- instoDecentralizedWeb3
- instoApyInterest
- instoAuthenticatorProgress
- instoCoinbaseOneShield
- instoTrading
- instoFiat
- instoprimeMobileApp
- instoEth

###### HeroSquare (26)

- instoSecurityKeyAuth
- instoWalletSecurity
- instoGovernance
- instoEarnGlobe
- instoStakingMissedReturns
- instoRequestSent
- instoEthStakingUpsell
- instoWeb3MobileSetupStart
- tradingPerpetualsUsdc
- instoCoinbaseOneProtectedCrypto
- instoOnChain
- instoDocumentSuccess
- instoOnChain
- cryptoPortfolioUsdc
- instoWallet
- instoPhoneUnknown
- instoKeyGenerationPending
- instoAddBankAccount
- instoEthStakingRewards
- instoStaking
- instoPrimeStaking
- instoOpenEmail
- instoPrivateKey
- instoKeyGenerationComplete
- instoAdd2Fa
- instoEnableBiometrics

###### SpotIcon (2)

- instoStakingProduct
- instantAccess

###### SpotRectangle (10)

- instoSemiCustodial
- instoEmptyTrading
- instoCryptoAndMore
- instoPrimeStaking
- instoEthStakingMovement
- stakingUpgrade
- insto
- instoStaking
- instoGetStartedInMinutes
- instoCurrency

###### SpotSquare (12)

- instantUnstaking
- instoEthStakingRewards
- instoStaking
- instoPrimeStaking
- instoEthStaking
- instoAuthenticatorProgress
- instoSideChainSide
- instoUbiKey
- instoSecurityKey
- instoWaiting
- instoDappWallet
- instoPixDeposits

##### ⭐️ Updated (1)

###### Pictogram (1)

- browserMultiPlatform

## 4.33.0 (3/11/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026-03-11. [[#495](https://github.com/coinbase/cds/pull/495)]

##### ⭐️ Added (1)

###### Pictogram (1)

- download

## 4.32.0 (3/3/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026-03-03. [[#466](https://github.com/coinbase/cds/pull/466)]

##### ⭐️ Added (4)

###### Pictogram (2)

- pieChartWithArrow
- pieChartWithArrowBlue

###### SpotSquare (2)

- pieChartWithArrow
- pieChartWithArrowBlue

## 4.31.0 (2/3/2026 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2026/02/03. [[#364](https://github.com/coinbase/cds/pull/364)]

##### ⭐️ Added (1)

###### Pictogram (1)

- arrowsUpDown

##### ⭐️ Updated (1)

###### Pictogram (1)

- baseCheckSmall

## 4.30.1 (2/3/2026 PST)

This is an artificial version bump with no new change.

## 4.30.0 (1/29/2026 PST)

##### ⭐️ Added (4)

###### Pictogram (1)

- commodities

###### HeroSquare (2)

- test
- borrowCoinsBtc

###### SpotSquare (1)

- goldSilverFutures

##### ⭐️ Updated (1)

###### SpotSquare (1)

- cryptoEconomyArrows

## 4.29.0 (12/5/2025 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2025/12/05. [[#215](https://github.com/coinbase/cds/pull/215)]

##### ⭐️ Added (2)

###### Pictogram (2)

- futures
- robot

##### ⭐️ Updated (48)

###### Pictogram (27)

- cloudNavigation
- baseGlobe
- baseChatBubbleHeart
- baseTile
- baseRockon
- basePower
- baseCreatorCoin
- baseSmile
- baseRocket
- coinbaseWalletApp
- linkYourAccount
- baseCoinStar
- baseHandStar
- baseConfetti
- baseGem
- baseSaved
- baseStack
- baseCertificateStar
- baseLightningbolt
- baseStar
- baseAscend
- baseRibbon
- baseExchange
- baseComet
- baseComputer
- baseDoor
- baseLogo

###### HeroSquare (10)

- walletAsset
- restrictedCountry
- baseCreatorCoin
- baseCreatorCoinEmpty
- baseSocial
- exploreDecentralizedApps
- walletUi
- referralsWalletPhones
- downloadCoinbaseWallet
- linkingYourWalletToYourCoinbaseAccount

###### SpotIcon (2)

- walletLogo
- base

###### SpotRectangle (4)

- downloadCoinbaseWalletArrow
- linkingYourWalletToYourCoinbaseAccount
- linkCoinbaseWallet
- exploreDecentralizedApps

###### SpotSquare (5)

- baseSwitch
- linkingYourWalletToYourCoinbaseAccount
- linkCoinbaseWallet
- walletApp
- baseCreatorCoin

## 4.28.0 (11/18/2025 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2025/11/18. [[#173](https://github.com/coinbase/cds/pull/173)]

##### ⭐️ Added (8)

###### Pictogram (7)

- calendarHighlight
- podium
- pieChartData
- cryptoCoins
- crystalBallInsight
- moneyCrypto
- loop

###### SpotIcon (1)

- arrowsUpDown

## 4.27.0 (11/14/2025 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2025-11-14. [[#164](https://github.com/coinbase/cds/pull/164)]

##### ⭐️ Added (10)

###### Pictogram (2)

- btcOneHundred
- bigBtcSend

###### HeroSquare (6)

- moreGains
- usdAndUsdc
- futuresAndPerps
- futuresVsPerps
- futuresExpire
- tradingWithLeverage

###### SpotRectangle (1)

- usdcLoanEth

###### SpotSquare (1)

- baseQuickBuy

## 4.26.1 (11/7/2025 PST)

This is an artificial version bump with no new change.

## 4.26.0 (11/5/2025 PST)

#### 🚀 Updates

- Publish illustrations 2025-11-05. [[#142](https://github.com/coinbase/cds/pull/142)]

##### ⭐️ Added (28)

###### Pictogram (28)

- baseLightningbolt
- baseTile
- baseLayout
- baseAscend
- baseComputer
- baseStar
- baseDoor
- baseComet
- baseRibbon
- baseMedal
- baseSmile
- baseSaved
- baseRockon
- basePower
- baseFire
- basePlant
- baseRocket
- baseCreatorCoin
- baseEarnedBadge
- baseExchange
- baseStack
- baseGlobe
- baseChatBubbleHeart
- baseGem
- baseCoinStar
- baseCertificateStar
- baseHandStar
- baseConfetti

##### ⭐️ Updated (1)

###### SpotSquare (1)

- cryptoEconomyArrows

## 4.25.0 (10/24/2025 PST)

#### 🚀 Updates

- Publish illustrations 2025/10/24. [[#130](https://github.com/coinbase/cds/pull/130)]

##### ⭐️ Added (2)

###### Pictogram (1)

- futures

###### SpotSquare (1)

- cryptoEconomyArrows

##### ⭐️ Updated (29)

###### Pictogram (9)

- baseSendSmall
- baseMintNftSmall
- basePiechartSmall
- baseDecentralizationSmall
- baseLoadingSmall
- baseDiamondTrophy
- baseTargetSmall
- baseLocationSmall
- baseConnectSmall

###### HeroSquare (17)

- baseRewardsCalmLarge
- basePaycoinLarge
- baseChartLarge
- baseDecentralizationLarge
- baseCoinCryptoLarge
- baseSendLarge
- baseNetworkLarge
- baseEmptyLarge
- baseCoinNetworkLarge
- baseLocationLarge
- baseMintNftLarge
- baseNftLarge
- baseTargetLarge
- basePiechartLarge
- baseSecurityLarge
- baseSocial
- basePeopleLarge

###### SpotSquare (3)

- baseChartMedium
- baseIdMedium
- baseCoinNetworkMedium

## 4.24.0 (10/10/2025 PST)

#### 🚀 Updates

- Feat: Publish illustrations 2025-10-10. [[#94](https://github.com/coinbase/cds/pull/94)]

##### ⭐️ Added (4)

###### Pictogram (2)

- coinbaseUnlockOffers
- coinbaseOneUnlimitedRewards

###### SpotSquare (2)

- coinbaseUnlockOffers
- baseCreatorCoin

##### ⭐️ Updated (2)

###### Pictogram (1)

- instantUnstakingClock

###### HeroSquare (1)

- instantUnstakingClock

## 4.23.1 (10/6/2025 PST)

This is an artificial version bump with no new change.

## 4.23.0 (9/25/2025 PST)

- Feat: Publish illustrations 09/30/2025. [[#38](https://github.com/coinbase/cds/pull/38)]

##### ⭐️ Added (8)

###### Spot Rectangle (4)

- calendar
- coinGateway
- graphChartTrading
- tokenSales

###### Hero Square (2)

- graphChartTrading
- stakingMissedReturnsUsdc

###### Pictogram (2)

- coinbaseLogoAdvancedBrand
- tokenSales

##### ⭐️ Updated (3)

###### Hero Square (1)

- baseConnectLarge

###### Pictogram (1)

- futures

###### Spot Rectangle (1)

- fiatInterest

## 4.22.1 (10/1/2025 PST)

#### 🐞 Fixes

- Update links for new repo. [[#42](https://github.com/coinbase/cds/pull/42)]

## 4.22.0 (9/25/2025 PST)

#### 🚀 Updates

- Feat: Publish illustrations 09/25/2025. [[#17](https://github.com/coinbase/cds/pull/20)]

##### ⭐️ Added (3)

###### Pictogram (1)

- coinbaseOneProductInvestWeekly

###### Spot Icon (1)

- coinbaseOneProductInvestWeekly

###### Spot Rectangle (1)

- fiatInterest

## 4.21.1 (9/23/2025 PST)

#### 🐞 Fixes

- This is an artificial version bump.

## 4.21.0 (9/18/2025 PST)

- Prepare for open source release.

---

<sub>Release entries above are generated by `nx release` from version plans. See the [NPM registry](https://www.npmjs.com/package/@coinbase/cds-illustrations) for published versions. `@coinbase/cds-illustrations` adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).</sub>
