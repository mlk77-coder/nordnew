-- SharePoint list ID mapping per company (JSON)
ALTER TABLE `Companies`
  ADD COLUMN `spListMapping` JSON NULL COMMENT 'Module -> SharePoint list id mapping' AFTER `msConnected`;
