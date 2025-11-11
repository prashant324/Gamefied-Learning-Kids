# 🛍️ Reward Shop Feature Guide

## Overview
The Reward Shop allows users to spend their hard-earned coins on exciting rewards including badges, avatars, themes, and power-up boosters!

## Features

### 💰 Coin System
- Users start with **5,000 coins**
- Coins are earned by:
  - Playing games (Memory Match, Coin Catcher, Budget Balance, Investment Tower)
  - Completing quizzes
  - Achieving high scores
  - Daily login bonuses (future feature)
- Coins are saved in localStorage and persist across sessions

### 🎁 Reward Categories

#### 1. **Badges** (Trophy Section)
Show off your achievements with exclusive badges:
- 🏆 Savings Champion (500 coins) - Common
- 📈 Investment Guru (1,000 coins) - Rare
- 💼 Budget Master (800 coins) - Rare
- ⭐ Credit Score Hero (1,500 coins) - Epic
- 👑 Banking Legend (3,000 coins) - Legendary
- 🧙 Quiz Wizard (600 coins) - Common

#### 2. **Avatars** (Crown Section)
Customize your profile with unique avatars:
- 🐷 Piggy Bank (700 coins) - Common
- 💰 Money Bag (900 coins) - Rare
- 👔 Bank Manager (1,200 coins) - Rare
- 👑 Golden Crown (2,000 coins) - Epic
- 💎 Diamond (2,500 coins) - Epic
- 🚀 Rocket (3,500 coins) - Legendary

#### 3. **Themes** (Sparkles Section)
Change the look and feel of your app:
- 🌟 Golden Wealth (1,500 coins) - Rare
- 🌊 Ocean Savings (1,200 coins) - Rare
- 🌲 Forest Growth (1,300 coins) - Rare
- 💜 Royal Purple (2,200 coins) - Epic
- 🌙 Midnight Elite (2,800 coins) - Epic
- 🌈 Rainbow Wealth (4,000 coins) - Legendary

#### 4. **Boosters** (Zap Section)
Get temporary power-ups for games:
- ⚡ 2x Coins for 1 Game (300 coins) - Common
- ❤️ Extra Life Pack - 3 Lives (500 coins) - Common
- ⏰ Time Freeze 30s (600 coins) - Rare
- 💫 3x Coins for 1 Game (800 coins) - Rare
- 🍀 Lucky Charm (1,000 coins) - Epic
- 🎁 Mega Booster Pack (2,500 coins) - Legendary

### 🎨 Rarity System

Items are categorized by rarity with unique styling:
- **Common** - Gray border, affordable prices
- **Rare** - Blue border, moderate prices
- **Epic** - Purple border, premium prices
- **Legendary** - Orange/Gold gradient, exclusive items

### 📊 Shop Statistics

The shop displays three key metrics:
1. **Total Items Owned** - Track your collection
2. **Total Spent** - See how many coins you've invested
3. **Collection Progress** - Percentage of all items owned

### ✨ User Experience Features

- **Visual Feedback**: Beautiful animations on purchase
- **Purchase Confirmation**: Modal showing cost and remaining balance
- **Success Animation**: Celebratory animation after successful purchase
- **Locked Items**: Clear indication when you don't have enough coins
- **Owned Items**: Green checkmark on purchased items
- **Persistent Storage**: All purchases saved in localStorage
- **Real-time Updates**: Coin balance updates instantly

### 🎮 Integration with Games

Players earn coins based on:
- **Game performance**: Higher scores = more coins
- **Combo multipliers**: Consecutive successes increase rewards
- **Perfect execution**: Bonus coins for flawless performance
- **Time bonuses**: Quick completion adds extra coins

## How to Use

1. Navigate to **Home Page**
2. Click on **"Reward Shop"** card
3. Browse through 4 category tabs
4. Click **"Buy"** on any item you can afford
5. Confirm purchase in the modal
6. Watch the success animation!
7. Item is added to your collection

## Future Enhancements

- Daily login rewards
- Seasonal limited-time items
- Item equipping system
- Trade system between users
- Special bundles and discounts
- Achievement-based exclusive rewards
- Referral bonus coins

## Technical Implementation

- **State Management**: React hooks (useState, useEffect)
- **Persistence**: localStorage for purchases and coin balance
- **Animations**: Framer Motion for smooth transitions
- **UI Components**: Shadcn/ui for consistent design
- **Styling**: Tailwind CSS with ICICI brand colors
- **Icons**: Lucide React + Emoji icons

---

**Happy Shopping! 🛒💰**
