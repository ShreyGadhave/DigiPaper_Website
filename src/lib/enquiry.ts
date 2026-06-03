type EnquiryPayload = {
  name: string;
  phone: string;
  category?: string;
  message: string;
};

export async function submitEnquiry(payload: EnquiryPayload) {
  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

  if (!endpoint) {
    const subject = encodeURIComponent(`Enquiry from ${payload.name}`);
    const body = encodeURIComponent(`Name: ${payload.name}\nPhone: ${payload.phone}\nCategory: ${payload.category ?? 'General Enquiry'}\nMessage: ${payload.message}`);
    window.open(`mailto:digipaper9155@gmail.com?subject=${subject}&body=${body}`, '_blank', 'noopener,noreferrer');
    return;
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      ...payload,
      business: 'Digi Paper'
    })
  });

  if (!response.ok) {
    throw new Error('Unable to submit your enquiry right now.');
  }
}