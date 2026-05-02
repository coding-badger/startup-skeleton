export type CustomerStateLike = {
  id?: string;
  active_subscriptions?: Array<{
    id?: string;
    status?: string;
    product_id?: string;
  }>;
  granted_benefits?: Array<{
    id?: string;
    benefit_id?: string;
    benefit_type?: string;
    granted_at?: string;
  }>;
};

export function hasActiveSubscription(customerState: CustomerStateLike): boolean {
  return (
    customerState.active_subscriptions?.some((subscription) => subscription.status === "active") ??
    false
  );
}

export function getActiveBenefitIds(customerState: CustomerStateLike): string[] {
  return (
    customerState.granted_benefits
      ?.map((benefit) => benefit.benefit_id)
      .filter((benefitId): benefitId is string => Boolean(benefitId)) ?? []
  );
}

export function isEntitledToBenefit(customerState: CustomerStateLike, benefitId: string): boolean {
  return getActiveBenefitIds(customerState).includes(benefitId);
}
