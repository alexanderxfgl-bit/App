import useOnyx from '@hooks/useOnyx';
import {hasCardExpiredError, hasInsufficientFundsError} from '@libs/SubscriptionUtils';
import ONYXKEYS from '@src/ONYXKEYS';
import moment from 'moment';

function useTimeSensitiveBilling() {
    const [billingStatus] = useOnyx(ONYXKEYS.NVP_PRIVATE_BILLING_STATUS);
    const [account] = useOnyx(ONYXKEYS.ACCOUNT);
    const [amountOwed] = useOnyx(ONYXKEYS.NVP_PRIVATE_AMOUNT_OWED);
    const [firstDayFreeTrial] = useOnyx(ONYXKEYS.NVP_PRIVATE_FIRST_DAY_FREE_TRIAL);

    const hasBillingError = !!amountOwed && (hasCardExpiredError(billingStatus, amountOwed) || hasInsufficientFundsError(billingStatus, amountOwed));
    const shouldShowFixFailedBilling = hasBillingError && account?.hasPurchases === true;

    const shouldShowFreeTrialBanner = !!firstDayFreeTrial && moment(firstDayFreeTrial).isAfter(moment());

    return {
        shouldShowFixFailedBilling,
        shouldShowFreeTrialBanner,
    };

}

export default useTimeSensitiveBilling;

}

export default useTimeSensitiveBilling;
