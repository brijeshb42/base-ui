import * as React from 'react';
import type { ReferenceProps } from '@mui/internal-docs-kit';
import { ReferenceAccordion } from './ReferenceAccordion';
import { AttributesReferenceTable } from './AttributesReferenceTable';
import { CssVariablesReferenceTable } from './CssVariablesReferenceTable';
import { ParametersReferenceTable } from './ParametersReferenceTable';
import { PropertiesReferenceAccordion } from './PropertiesReferenceAccordion';
import { MethodsReferenceAccordion } from './MethodsReferenceAccordion';
import { AdditionalTypes } from './AdditionalTypes';
import { presentMethods, presentRows, renderDescription } from './referenceView';
import { FormattedType, TypeText } from './typePresentation';
import { TypePreviews } from '../TypeRef/TypeRef';

const NO_LINKS: Record<string, string> = {};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="ReferenceSectionHeading">{children}</h3>;
}

export function Reference({ data, hideDescription, showAdditionalTypes }: ReferenceProps) {
  if (data === null) {
    return <span>Loading API reference…</span>;
  }

  const links = data.links ?? NO_LINKS;
  const name = data.name;
  let content: React.ReactNode;

  if (data.kind === 'component') {
    content = (
      <React.Fragment>
        {Object.keys(data.props).length > 0 && (
          <ReferenceAccordion
            name={name}
            data={presentRows(data.props, links)}
            className="ReferenceBlockSpaced"
          />
        )}
        {Object.keys(data.dataAttributes).length > 0 && (
          <AttributesReferenceTable
            name={name}
            data={presentRows(data.dataAttributes, links)}
            className="ReferenceBlockSpaced"
          />
        )}
        {Object.keys(data.cssVariables).length > 0 && (
          <CssVariablesReferenceTable
            name={name}
            data={presentRows(data.cssVariables, links)}
            className="ReferenceBlockSpaced"
          />
        )}
      </React.Fragment>
    );
  }

  if (data.kind === 'function') {
    const [signature] = [...data.signatures].sort(
      (a, b) => b.parameters.length - a.parameters.length,
    );

    const getId = (id: string) => id.replace('.', '');

    if (signature) {
      const parameters = Object.fromEntries(
        signature.parameters.map((parameter) => [parameter.name, parameter]),
      );

      content = (
        <React.Fragment>
          {signature.expandedProperties && (
            <React.Fragment>
              <SectionHeading>
                {signature.expandedTypeName ? 'Parameters' : 'Properties'}
              </SectionHeading>
              {signature.expandedTypeName && (
                <p className="ReferenceSectionSubtext">
                  <code>
                    <TypeText value={signature.expandedTypeName} />
                  </code>
                </p>
              )}
              <ReferenceAccordion
                name={name}
                data={presentRows(signature.expandedProperties, links, getId)}
                nameLabel={signature.expandedTypeName ? 'Prop' : 'Property'}
                caption="Parameter properties table"
                hideDefault
                className="ReferenceBlock"
              />
            </React.Fragment>
          )}
          {!signature.expandedProperties && signature.parameters.length > 0 && (
            <React.Fragment>
              <SectionHeading>Parameters</SectionHeading>
              <ParametersReferenceTable
                name={name}
                data={presentRows(parameters, links, getId)}
                className="ReferenceBlock"
              />
            </React.Fragment>
          )}

          {signature.returnValue.properties ? (
            <React.Fragment>
              <SectionHeading>Return value</SectionHeading>
              <p className="ReferenceSectionSubtext">
                <code>
                  <TypeText value={signature.returnValue.type} />
                </code>
              </p>
              <ReferenceAccordion
                name={name}
                data={presentRows(signature.returnValue.properties, links, getId)}
                nameLabel="Property"
                caption="Return value properties table"
                hideRequired
                hideDefault
                className="ReferenceBlock"
              />
            </React.Fragment>
          ) : (
            <div className="ReferenceBlock">
              <SectionHeading>Return value</SectionHeading>
              <FormattedType mode="return" value={signature.returnValue.type} links={links} />
            </div>
          )}
        </React.Fragment>
      );
    }
  }

  if (data.kind === 'class') {
    const staticMethods = Object.fromEntries(
      Object.entries(data.methods).filter(([, method]) => method.isStatic),
    );

    const instanceMethods = Object.fromEntries(
      Object.entries(data.methods).filter(([, method]) => !method.isStatic),
    );

    const parameters = Object.fromEntries(
      data.constructorParameters.map((parameter) => [parameter.name, parameter]),
    );

    content = (
      <React.Fragment>
        {Object.keys(staticMethods).length > 0 && (
          <React.Fragment>
            <SectionHeading>Static methods</SectionHeading>
            <MethodsReferenceAccordion
              name={name}
              data={presentMethods(staticMethods, links)}
              className="ReferenceBlock"
              methodLabel="Static method"
            />
          </React.Fragment>
        )}
        {data.constructorParameters.length > 0 && (
          <React.Fragment>
            <SectionHeading>Constructor parameters</SectionHeading>
            <ParametersReferenceTable
              name={name}
              data={presentRows(parameters, links)}
              className="ReferenceBlock"
            />
          </React.Fragment>
        )}
        {Object.keys(data.properties).length > 0 && (
          <React.Fragment>
            <SectionHeading>Properties</SectionHeading>
            <PropertiesReferenceAccordion
              name={name}
              data={presentRows(data.properties, links)}
              className="ReferenceBlock"
            />
          </React.Fragment>
        )}
        {Object.keys(instanceMethods).length > 0 && (
          <React.Fragment>
            <SectionHeading>Methods</SectionHeading>
            <MethodsReferenceAccordion
              name={name}
              data={presentMethods(instanceMethods, links)}
              className="ReferenceBlock"
            />
          </React.Fragment>
        )}
      </React.Fragment>
    );
  }

  const previews = Object.fromEntries(
    data.additionalTypes.flatMap(({ name: typeName, code, aliases }) => {
      if (!code) {
        return [];
      }

      const preview = <FormattedType mode="declaration" value={code} links={links} />;

      return [typeName, ...aliases].map((alias) => [alias, preview]);
    }),
  );

  const additionalTypes = data.additionalTypes.map(({ id, name: typeName, label, reExportOf }) => ({
    id,
    name: typeName,
    label,
    reExportOf,
    reExportHref: reExportOf && links[reExportOf],
  }));

  return (
    <TypePreviews value={previews}>
      {!hideDescription && renderDescription(data.description, links)}
      {content}
      {additionalTypes.length > 0 && (
        <AdditionalTypes data={additionalTypes} show={showAdditionalTypes} />
      )}
    </TypePreviews>
  );
}
