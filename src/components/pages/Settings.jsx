import { useEffect, useState } from "react";
import styled from "styled-components";

import {
  User,
  Bell,
  Wallet,
  Shield,
  Moon,
  Save,
  RotateCcw,
  Check,
  Mail,
  DollarSign,
  Target,
} from "lucide-react";

const DEFAULT_SETTINGS = {
  name: "Amna",
  email: "amna@example.com",
  currency: "USD",
  monthlyBudget: 2800,
  notifications: true,
  budgetAlerts: true,
  darkMode: true,
};

const Settings = () => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem("expenseSettings");

    if (savedSettings) {
      try {
        setSettings({
          ...DEFAULT_SETTINGS,
          ...JSON.parse(savedSettings),
        });
      } catch (error) {
        console.error("Could not load settings:", error);
      }
    }
  }, []);

  // Handle normal input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSaved(false);
  };

  // Handle toggle settings
  const handleToggle = (name) => {
    setSettings((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));

    setSaved(false);
  };

  // Save settings
  const handleSave = () => {
    localStorage.setItem(
      "expenseSettings",
      JSON.stringify(settings)
    );

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  // Reset settings
  const handleReset = () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all settings?"
    );

    if (!confirmed) return;

    setSettings(DEFAULT_SETTINGS);

    localStorage.setItem(
      "expenseSettings",
      JSON.stringify(DEFAULT_SETTINGS)
    );

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 2500);
  };

  return (
    <Page>

      {/* ================= HEADER ================= */}

      <Header>
        <HeaderLeft>
          <HeaderIcon>
            <Shield size={22} />
          </HeaderIcon>

          <div>
            <Eyebrow>ACCOUNT SETTINGS</Eyebrow>

            <Title>
              Manage Your <span>Settings</span>
            </Title>

            <Subtitle>
              Customize your profile, preferences and financial
              notifications.
            </Subtitle>
          </div>
        </HeaderLeft>

        <StatusBadge>
          <Check size={15} />
          {saved ? "Changes Saved" : "All Settings"}
        </StatusBadge>
      </Header>


      {/* ================= CONTENT ================= */}

      <SettingsGrid>

        {/* ================= PROFILE ================= */}

        <Panel>
          <PanelHeader>
            <HeaderIconSmall>
              <User size={18} />
            </HeaderIconSmall>

            <div>
              <PanelTitle>Profile Information</PanelTitle>

              <PanelSubtitle>
                Update your personal account information.
              </PanelSubtitle>
            </div>
          </PanelHeader>

          <FormGrid>

            <Field>
              <Label>
                <User size={14} />
                Full Name
              </Label>

              <Input
                type="text"
                name="name"
                value={settings.name}
                onChange={handleChange}
                placeholder="Enter your name"
              />
            </Field>


            <Field>
              <Label>
                <Mail size={14} />
                Email Address
              </Label>

              <Input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
            </Field>

          </FormGrid>
        </Panel>


        {/* ================= FINANCIAL ================= */}

        <Panel>
          <PanelHeader>
            <HeaderIconSmall $orange>
              <Wallet size={18} />
            </HeaderIconSmall>

            <div>
              <PanelTitle>Financial Preferences</PanelTitle>

              <PanelSubtitle>
                Configure your budget and currency.
              </PanelSubtitle>
            </div>
          </PanelHeader>

          <FormGrid>

            <Field>
              <Label>
                <DollarSign size={14} />
                Currency
              </Label>

              <Select
                name="currency"
                value={settings.currency}
                onChange={handleChange}
              >
                <option value="USD">USD — US Dollar</option>
                <option value="PKR">PKR — Pakistani Rupee</option>
                <option value="EUR">EUR — Euro</option>
                <option value="GBP">GBP — British Pound</option>
                <option value="AED">AED — UAE Dirham</option>
                <option value="SAR">SAR — Saudi Riyal</option>
              </Select>
            </Field>


            <Field>
              <Label>
                <Target size={14} />
                Monthly Budget
              </Label>

              <InputWrapper>
                <InputPrefix>
                  {settings.currency}
                </InputPrefix>

                <BudgetInput
                  type="number"
                  name="monthlyBudget"
                  min="0"
                  value={settings.monthlyBudget}
                  onChange={handleChange}
                />
              </InputWrapper>
            </Field>

          </FormGrid>


          {/* Budget Preview */}

          <BudgetPreview>
            <BudgetPreviewTop>
              <span>Monthly Budget</span>

              <strong>
                {settings.currency}{" "}
                {Number(
                  settings.monthlyBudget || 0
                ).toLocaleString()}
              </strong>
            </BudgetPreviewTop>

            <BudgetTrack>
              <BudgetFill />
            </BudgetTrack>

            <BudgetHint>
              This budget will be used across your dashboard.
            </BudgetHint>
          </BudgetPreview>
        </Panel>


        {/* ================= NOTIFICATIONS ================= */}

        <Panel>
          <PanelHeader>
            <HeaderIconSmall $green>
              <Bell size={18} />
            </HeaderIconSmall>

            <div>
              <PanelTitle>Notifications</PanelTitle>

              <PanelSubtitle>
                Control how you receive financial alerts.
              </PanelSubtitle>
            </div>
          </PanelHeader>


          <ToggleList>

            <ToggleItem>
              <ToggleInfo>
                <ToggleTitle>
                  Expense Notifications
                </ToggleTitle>

                <ToggleDescription>
                  Get notified when new transactions are added.
                </ToggleDescription>
              </ToggleInfo>

              <Toggle
                $active={settings.notifications}
                onClick={() =>
                  handleToggle("notifications")
                }
              >
                <ToggleCircle
                  $active={settings.notifications}
                />
              </Toggle>
            </ToggleItem>


            <ToggleItem>
              <ToggleInfo>
                <ToggleTitle>
                  Budget Alerts
                </ToggleTitle>

                <ToggleDescription>
                  Receive alerts when you're close to your budget.
                </ToggleDescription>
              </ToggleInfo>

              <Toggle
                $active={settings.budgetAlerts}
                onClick={() =>
                  handleToggle("budgetAlerts")
                }
              >
                <ToggleCircle
                  $active={settings.budgetAlerts}
                />
              </Toggle>
            </ToggleItem>

          </ToggleList>
        </Panel>


        {/* ================= APPEARANCE ================= */}

        <Panel>
          <PanelHeader>
            <HeaderIconSmall>
              <Moon size={18} />
            </HeaderIconSmall>

            <div>
              <PanelTitle>Appearance</PanelTitle>

              <PanelSubtitle>
                Customize the appearance of your dashboard.
              </PanelSubtitle>
            </div>
          </PanelHeader>


          <AppearanceBox>

            <AppearanceInfo>
              <AppearanceIcon>
                <Moon size={20} />
              </AppearanceIcon>

              <div>
                <ToggleTitle>
                  Dark Mode
                </ToggleTitle>

                <ToggleDescription>
                  Use the dark interface across your dashboard.
                </ToggleDescription>
              </div>
            </AppearanceInfo>


            <Toggle
              $active={settings.darkMode}
              onClick={() =>
                handleToggle("darkMode")
              }
            >
              <ToggleCircle
                $active={settings.darkMode}
              />
            </Toggle>

          </AppearanceBox>

        </Panel>

      </SettingsGrid>


      {/* ================= ACTIONS ================= */}

      <Actions>

        <ResetButton onClick={handleReset}>
          <RotateCcw size={16} />
          Reset
        </ResetButton>


        <SaveButton onClick={handleSave}>
          {saved ? (
            <>
              <Check size={17} />
              Saved
            </>
          ) : (
            <>
              <Save size={17} />
              Save Changes
            </>
          )}
        </SaveButton>

      </Actions>

    </Page>
  );
};

export default Settings;


// =====================================================
// PAGE
// =====================================================

const Page = styled.div`
  width: 100%;

  max-width: 1400px;

  margin: 0 auto;

  padding: 30px 85px 70px;

  color: #eeeeF2;
  //  background-color: #0d0d11;
`;


// =====================================================
// HEADER
// =====================================================

const Header = styled.div`
  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 20px;

  padding: 28px 30px;

  margin-bottom: 20px;

  border-radius: 22px;

  background:
    radial-gradient(
      circle at 10% 20%,
      rgba(255, 126, 0, 0.13),
      transparent 35%
    ),
    linear-gradient(
      135deg,
      #111214,
      #191a1f
    );

  border: 1px solid #2b2c31;

  box-shadow:
    0 20px 50px rgba(0, 0, 0, 0.3);

  @media (max-width: 700px) {
    flex-direction: column;

    align-items: flex-start;
  }
`;


// =====================================================
// HEADER LEFT
// =====================================================

const HeaderLeft = styled.div`
  display: flex;

  align-items: center;

  gap: 16px;
`;


// =====================================================
// HEADER ICON
// =====================================================

const HeaderIcon = styled.div`
  width: 48px;

  height: 48px;

  display: grid;

  place-items: center;

  flex-shrink: 0;

  border-radius: 14px;

  background: rgba(255, 126, 0, 0.1);

  border: 1px solid rgba(255, 126, 0, 0.2);

  color: #ff8500;
`;


// =====================================================
// EYEBROW
// =====================================================

const Eyebrow = styled.div`
  margin-bottom: 5px;

  font-size: 10px;

  font-weight: 700;

  letter-spacing: 1.7px;

  color: #777980;
`;


// =====================================================
// TITLE
// =====================================================

const Title = styled.h1`
  margin: 0;

  font-size: 28px;

  line-height: 1.15;

  font-weight: 600;

  letter-spacing: -0.8px;

  color: #f4f4f7;

  span {
    color: #ff8500;
  }

  @media (max-width: 550px) {
    font-size: 24px;
  }
`;


// =====================================================
// SUBTITLE
// =====================================================

const Subtitle = styled.p`
  margin: 7px 0 0;

  font-size: 12px;

  line-height: 1.5;

  color: #85868f;
`;


// =====================================================
// STATUS BADGE
// =====================================================

const StatusBadge = styled.div`
  display: flex;

  align-items: center;

  gap: 7px;

  padding: 9px 13px;

  border-radius: 99px;

  background: rgba(51, 202, 130, 0.08);

  border: 1px solid rgba(51, 202, 130, 0.18);

  color: #55d093;

  font-size: 11px;

  font-weight: 600;

  white-space: nowrap;
`;


// =====================================================
// SETTINGS GRID
// =====================================================

const SettingsGrid = styled.div`
  display: grid;

  grid-template-columns: 1fr 1fr;

  gap: 20px;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
  }
`;


// =====================================================
// PANEL
// =====================================================

const Panel = styled.div`
  padding: 24px;

  border-radius: 20px;

  background: #151619;

  border: 1px solid #292a30;

  box-shadow:
    0 12px 35px rgba(0, 0, 0, 0.18);

  transition: 0.25s ease;

  &:hover {
    border-color: #36373e;
  }
`;


// =====================================================
// PANEL HEADER
// =====================================================

const PanelHeader = styled.div`
  display: flex;

  align-items: flex-start;

  gap: 13px;

  margin-bottom: 24px;
`;


// =====================================================
// SMALL ICON
// =====================================================

const HeaderIconSmall = styled.div`
  width: 38px;

  height: 38px;

  display: grid;

  place-items: center;

  flex-shrink: 0;

  border-radius: 11px;

  background: ${({ $orange, $green }) =>
    $orange
      ? "rgba(255, 126, 0, 0.1)"
      : $green
      ? "rgba(51, 202, 130, 0.1)"
      : "rgba(255, 255, 255, 0.05)"};

  color: ${({ $orange, $green }) =>
    $orange
      ? "#ff8500"
      : $green
      ? "#55d093"
      : "#aaaaaf"};

  border: 1px solid
    ${({ $orange, $green }) =>
      $orange
        ? "rgba(255, 126, 0, 0.18)"
        : $green
        ? "rgba(51, 202, 130, 0.18)"
        : "#292a30"};
`;


// =====================================================
// PANEL TITLE
// =====================================================

const PanelTitle = styled.h3`
  margin: 0;

  font-size: 16px;

  font-weight: 600;

  color: #eeeeF2;
`;


// =====================================================
// PANEL SUBTITLE
// =====================================================

const PanelSubtitle = styled.p`
  margin: 5px 0 0;

  font-size: 11px;

  color: #777980;

  line-height: 1.5;
`;


// =====================================================
// FORM GRID
// =====================================================

const FormGrid = styled.div`
  display: grid;

  grid-template-columns: 1fr 1fr;

  gap: 16px;

  @media (max-width: 550px) {
    grid-template-columns: 1fr;
  }
`;


// =====================================================
// FIELD
// =====================================================

const Field = styled.div`
  display: flex;

  flex-direction: column;

  gap: 8px;
`;


// =====================================================
// LABEL
// =====================================================

const Label = styled.label`
  display: flex;

  align-items: center;

  gap: 6px;

  font-size: 10px;

  font-weight: 600;

  color: #a4a5ac;
`;


// =====================================================
// INPUT
// =====================================================

const Input = styled.input`
  width: 100%;

  box-sizing: border-box;

  padding: 12px 13px;

  border-radius: 11px;

  background: #1d1e23;

  border: 1px solid #303139;

  outline: none;

  color: #eeeeF2;

  font-size: 12px;

  transition: 0.2s ease;

  &::placeholder {
    color: #5f6068;
  }

  &:focus {
    border-color: #ff8500;

    box-shadow:
      0 0 0 3px rgba(255, 126, 0, 0.08);
  }
`;


// =====================================================
// SELECT
// =====================================================

const Select = styled.select`
  width: 100%;

  box-sizing: border-box;

  padding: 12px 13px;

  border-radius: 11px;

  background: #1d1e23;

  border: 1px solid #303139;

  outline: none;

  color: #eeeeF2;

  font-size: 12px;

  cursor: pointer;

  &:focus {
    border-color: #ff8500;
  }

  option {
    background: #1d1e23;

    color: #eeeeF2;
  }
`;


// =====================================================
// INPUT WRAPPER
// =====================================================

const InputWrapper = styled.div`
  position: relative;
`;


// =====================================================
// INPUT PREFIX
// =====================================================

const InputPrefix = styled.span`
  position: absolute;

  left: 13px;

  top: 50%;

  transform: translateY(-50%);

  font-size: 9px;

  color: #777980;

  pointer-events: none;
`;


// =====================================================
// BUDGET INPUT
// =====================================================

const BudgetInput = styled(Input)`
  padding-left: 45px;
`;


// =====================================================
// BUDGET PREVIEW
// =====================================================

const BudgetPreview = styled.div`
  margin-top: 20px;

  padding: 15px;

  border-radius: 13px;

  background: #1b1c20;

  border: 1px solid #292a30;
`;


// =====================================================
// BUDGET PREVIEW TOP
// =====================================================

const BudgetPreviewTop = styled.div`
  display: flex;

  justify-content: space-between;

  align-items: center;

  margin-bottom: 10px;

  font-size: 10px;

  color: #85868f;

  strong {
    color: #eeeeF2;

    font-size: 12px;
  }
`;


// =====================================================
// BUDGET TRACK
// =====================================================

const BudgetTrack = styled.div`
  width: 100%;

  height: 6px;

  overflow: hidden;

  border-radius: 99px;

  background: #292a30;
`;


// =====================================================
// BUDGET FILL
// =====================================================

const BudgetFill = styled.div`
  width: 38%;

  height: 100%;

  border-radius: inherit;

  background: linear-gradient(
    90deg,
    #ff7200,
    #ff9a3d
  );
`;


// =====================================================
// BUDGET HINT
// =====================================================

const BudgetHint = styled.div`
  margin-top: 8px;

  font-size: 9px;

  color: #64656d;
`;


// =====================================================
// TOGGLE LIST
// =====================================================

const ToggleList = styled.div`
  display: flex;

  flex-direction: column;

  gap: 12px;
`;


// =====================================================
// TOGGLE ITEM
// =====================================================

const ToggleItem = styled.div`
  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 15px;

  padding: 15px;

  border-radius: 13px;

  background: #1b1c20;

  border: 1px solid #292a30;
`;


// =====================================================
// TOGGLE INFO
// =====================================================

const ToggleInfo = styled.div`
  min-width: 0;
`;


// =====================================================
// TOGGLE TITLE
// =====================================================

const ToggleTitle = styled.div`
  font-size: 12px;

  font-weight: 600;

  color: #e7e7eb;
`;


// =====================================================
// TOGGLE DESCRIPTION
// =====================================================

const ToggleDescription = styled.div`
  margin-top: 4px;

  font-size: 9px;

  line-height: 1.5;

  color: #6f7078;
`;


// =====================================================
// TOGGLE
// =====================================================

const Toggle = styled.button`
  position: relative;

  width: 42px;

  height: 23px;

  flex-shrink: 0;

  padding: 0;

  border: none;

  border-radius: 99px;

  cursor: pointer;

  background: ${({ $active }) =>
    $active ? "#ff7a00" : "#303139"};

  transition: 0.25s ease;

  box-shadow: ${({ $active }) =>
    $active
      ? "0 0 15px rgba(255, 126, 0, 0.25)"
      : "none"};
`;


// =====================================================
// TOGGLE CIRCLE
// =====================================================

const ToggleCircle = styled.span`
  position: absolute;

  top: 3px;

  left: ${({ $active }) =>
    $active ? "22px" : "3px"};

  width: 17px;

  height: 17px;

  border-radius: 50%;

  background: #f4f4f4;

  transition: 0.25s ease;
`;


// =====================================================
// APPEARANCE
// =====================================================

const AppearanceBox = styled.div`
  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 20px;

  padding: 17px;

  border-radius: 14px;

  background: #1b1c20;

  border: 1px solid #292a30;
`;


// =====================================================
// APPEARANCE INFO
// =====================================================

const AppearanceInfo = styled.div`
  display: flex;

  align-items: center;

  gap: 13px;
`;


// =====================================================
// APPEARANCE ICON
// =====================================================

const AppearanceIcon = styled.div`
  width: 40px;

  height: 40px;

  display: grid;

  place-items: center;

  border-radius: 11px;

  background: #25262c;

  color: #ff8500;

  border: 1px solid #303139;
`;


// =====================================================
// ACTIONS
// =====================================================

const Actions = styled.div`
  display: flex;

  justify-content: flex-end;

  align-items: center;

  gap: 12px;

  margin-top: 20px;

  @media (max-width: 500px) {
    flex-direction: column;

    button {
      width: 100%;
    }
  }
`;


// =====================================================
// RESET BUTTON
// =====================================================

const ResetButton = styled.button`
  display: flex;

  align-items: center;

  justify-content: center;

  gap: 8px;

  padding: 12px 18px;

  border-radius: 11px;

  background: #1b1c20;

  border: 1px solid #303139;

  color: #96979f;

  font-size: 11px;

  cursor: pointer;

  transition: 0.2s ease;

  &:hover {
    color: #eeeeF2;

    border-color: #45464e;

    background: #222329;
  }
`;


// =====================================================
// SAVE BUTTON
// =====================================================

const SaveButton = styled.button`
  display: flex;

  align-items: center;

  justify-content: center;

  gap: 8px;

  padding: 12px 20px;

  border: none;

  border-radius: 11px;

  background: linear-gradient(
    135deg,
    #ff7200,
    #ff8f27
  );

  color: #111;

  font-size: 11px;

  font-weight: 700;

  cursor: pointer;

  box-shadow:
    0 8px 20px rgba(255, 126, 0, 0.18);

  transition: 0.2s ease;

  &:hover {
    transform: translateY(-2px);

    box-shadow:
      0 12px 25px rgba(255, 126, 0, 0.25);
  }

  &:active {
    transform: translateY(0);
  }
`;