import {
  Bell,
  ChevronDown,
  CalendarDays,
  WalletCards,
} from "lucide-react";

import {
  HeaderWrapper,
  HeaderTop,
  Brand,
  BrandIcon,
  BrandText,
  HeaderActions,
  NotificationButton,
  Profile,
  Avatar,
  ProfileInfo,
  ProfileName,
  ProfilePlan,
  HeaderBody,
  DateRow,
  WelcomeText,
  WelcomeName,
  BudgetMiniCard,
  BudgetTitle,
  BudgetMonth,
  BudgetAmount,
  ProgressTrack,
  ProgressBar,
  BudgetFooter,
  HeaderBackground,
} from "../styles/HeaderStyles";

function Header() {
  return (
    <HeaderWrapper>
      <HeaderBackground />

      <HeaderTop>
        <Brand>
          <BrandIcon>
            <WalletCards size={18} />
          </BrandIcon>

          <BrandText>ExpenseFlow</BrandText>
        </Brand>

        <HeaderActions>
          <NotificationButton>
            <Bell size={18} />
            <span />
          </NotificationButton>

          <Profile>
            <Avatar>AK</Avatar>

            <ProfileInfo>
              <ProfileName>Amna Khanum</ProfileName>
              <ProfilePlan>Personal Plan</ProfilePlan>
            </ProfileInfo>

            <ChevronDown size={16} />
          </Profile>
        </HeaderActions>
      </HeaderTop>

      <HeaderBody>
        <div>
          <DateRow>
            <CalendarDays size={15} />
            Wednesday, 17 August 2026
          </DateRow>

          <WelcomeText>
            Welcome Back,
            <WelcomeName>Amna khan.</WelcomeName>
          </WelcomeText>
        </div>

        <BudgetMiniCard>
          <BudgetTitle>Monthly Budget</BudgetTitle>
          <BudgetMonth>August 2026</BudgetMonth>

          <BudgetAmount>
            You've spent <strong>$1,240</strong> of $2,800
          </BudgetAmount>

          <ProgressTrack>
            <ProgressBar $progress={44} />
          </ProgressTrack>

          <BudgetFooter>
            <strong>$1,560</strong>
            <span>44%</span>
          </BudgetFooter>
        </BudgetMiniCard>
      </HeaderBody>
    </HeaderWrapper>
  );
}

export default Header;