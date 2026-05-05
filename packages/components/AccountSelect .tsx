import { Select } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";
import { RootState } from "../store";
import { setAccountCode, setAccountName } from "../store/layoutSlice";

const AccountSelect = ({ accountList }: { accountList: { accountCode: string; accountName: string }[] }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const accountCode = useSelector((state: RootState) => state.layout.accountCode);

  const renderLabel = (opt: any) => (
    <div className="flex items-center gap-1">
      <span className="text-primary font-medium">{opt.accountCode}</span>
      <span>-</span>
      <span className="text-muted-foreground font-semibold">{opt.accountName}</span>
    </div>
  );

  const handleChangeAccountCode = (code: string) => {
    const findAccountName = accountList.find((x) => x.accountCode === code)?.accountName ?? "";

    dispatch(setAccountCode(code));
    dispatch(setAccountName(findAccountName));
  };

  return (
    <Select
      value={accountCode}
      onChange={(val) => handleChangeAccountCode(val)}
      placeholder={t("Header.ChonTaiKhoan")}
      style={{ width: 200 }}
      size="large"
      suffixIcon={<ChevronDown size={16} />}
      showSearch
      filterOption={(input, option) => (option?.searchText ?? "").toLowerCase().includes(input.toLowerCase())}
      options={accountList.map((acc) => ({
        value: acc.accountCode,
        label: renderLabel(acc),
        searchText: `${acc.accountCode} - ${acc.accountName}`,
      }))}
    />
  );
};

export default AccountSelect;
