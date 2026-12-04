import type { ChangeEvent, FC, FormEvent } from 'react';

import { Button } from '@/components';

import { useTranslation } from '@/hooks';

import {
  StyledError,
  StyledField,
  StyledForm,
  StyledHint,
  StyledInput,
  StyledLabel,
  StyledRow,
} from './SearchFormStyle';

export interface ISearchFormProps {
  value: string;
  error: string | null;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

const ERROR_ID = 'carrier-search-error';

const SearchForm: FC<ISearchFormProps> = ({ value, error, onChange, onSubmit }) => {
  const { t } = useTranslation('common');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <StyledForm onSubmit={handleSubmit} noValidate>
      <StyledField>
        <StyledLabel htmlFor="carrier-identifier">{t('search.label')}</StyledLabel>
        <StyledRow>
          <StyledInput
            id="carrier-identifier"
            name="identifier"
            value={value}
            onChange={handleChange}
            placeholder={t('search.placeholder')}
            autoComplete="off"
            inputMode="text"
            aria-invalid={error !== null}
            aria-describedby={error === null ? undefined : ERROR_ID}
            $hasError={error !== null}
          />
          <Button type="submit">{t('search.submit')}</Button>
        </StyledRow>
        {error === null ? (
          <StyledHint>{t('search.hint')}</StyledHint>
        ) : (
          <StyledError id={ERROR_ID} role="alert">
            {error}
          </StyledError>
        )}
      </StyledField>
    </StyledForm>
  );
};

export default SearchForm;
