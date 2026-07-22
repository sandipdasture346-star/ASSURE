import { useState } from 'react';
import { useForm } from 'react-hook-form';
import styles from './QuoteForm.module.css';

function QuoteForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitSuccessful } } = useForm();
  const [toast, setToast] = useState('');

  const submitHandler = (data) => {
    setToast('Quote request submitted successfully. A team member will contact you shortly.');
    reset();
    window.setTimeout(() => setToast(''), 4200);
    console.log('Quote form submitted:', data);
  };

  return (
    <section className={styles.quote} id="quote">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>REQUEST A QUOTE</span>
          <h2>Tell us about your print project and we’ll prepare a tailored quote.</h2>
        </div>
        <form className={styles.form} onSubmit={handleSubmit(submitHandler)} noValidate>
          <div className={styles.grid}>
            <label className={styles.field}>
              <span>Name</span>
              <input type="text" placeholder="Your name" {...register('name', { required: 'Name is required' })} />
              {errors.name && <small>{errors.name.message}</small>}
            </label>
            <label className={styles.field}>
              <span>Company</span>
              <input type="text" placeholder="Company name" {...register('company')} />
            </label>
            <label className={styles.field}>
              <span>Phone</span>
              <input type="tel" placeholder="Phone number" {...register('phone', { required: 'Phone is required' })} />
              {errors.phone && <small>{errors.phone.message}</small>}
            </label>
            <label className={styles.field}>
              <span>Email</span>
              <input type="email" placeholder="Email address" {...register('email', { required: 'Email is required' })} />
              {errors.email && <small>{errors.email.message}</small>}
            </label>
          </div>

          <div className={styles.grid}>
            <label className={styles.field}>
              <span>Product</span>
              <input type="text" placeholder="E.g. business cards" {...register('product', { required: 'Product is required' })} />
              {errors.product && <small>{errors.product.message}</small>}
            </label>
            <label className={styles.field}>
              <span>Quantity</span>
              <input type="number" placeholder="Quantity" {...register('quantity', { required: 'Quantity is required' })} />
              {errors.quantity && <small>{errors.quantity.message}</small>}
            </label>
            <label className={styles.field}>
              <span>Paper Type</span>
              <input type="text" placeholder="Paper finish" {...register('paperType', { required: 'Paper type is required' })} />
              {errors.paperType && <small>{errors.paperType.message}</small>}
            </label>
            <label className={styles.field}>
              <span>Artwork Upload</span>
              <input type="file" {...register('artwork')} accept="image/*,application/pdf" />
            </label>
          </div>

          <label className={styles.field}>
            <span>Message</span>
            <textarea placeholder="Additional details" rows="5" {...register('message', { required: 'Message is required' })}></textarea>
            {errors.message && <small>{errors.message.message}</small>}
          </label>

          <button className={styles.submit} type="submit">Submit Request</button>
          {isSubmitSuccessful && toast && <div className={styles.toast}>{toast}</div>}
        </form>
      </div>
    </section>
  );
}

export default QuoteForm;
